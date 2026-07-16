import { 
  ref, 
  push, 
  get, 
  query, 
  orderByChild, 
  orderByKey, 
  startAt, 
  endAt, 
  equalTo,
  set,
  update as fbUpdate,
  remove as fbRemove,
  DataSnapshot 
} from 'firebase/database';
import { database } from './firebase';
import { Member, MemberFormData } from './types';

const MEMBERS_REF = 'members';

// Helper function to convert Firebase snapshot to Member object
const snapshotToMember = (snapshot: DataSnapshot): Member => {
  const data = snapshot.val();
  return {
    id: snapshot.key,
    ...data,
    created_at: data.created_at || new Date().toISOString(),
    updated_at: data.updated_at || new Date().toISOString()
  };
};

// Helper function to convert MemberFormData to Firebase format
const memberToFirebase = (memberData: MemberFormData) => {
  const now = new Date().toISOString();
  return {
    ...memberData,
    created_at: now,
    updated_at: now
  };
};

// Check if card number already exists
export const checkCardNumberExists = async (cardNo: string, excludeId?: string): Promise<boolean> => {
  try {
    const membersRef = ref(database, MEMBERS_REF);
    const cardQuery = query(membersRef, orderByChild('card_no'), equalTo(cardNo));
    const snapshot = await get(cardQuery);
    
    if (!snapshot.exists()) return false;
    
    // If excludeId is provided, check if the found member is different
    if (excludeId) {
      const members = snapshot.val();
      for (const [key, member] of Object.entries(members)) {
        if (key !== excludeId) {
          return true;
        }
      }
      return false;
    }
    
    return true;
  } catch (error) {
    console.error('Error checking card number:', error);
    throw error;
  }
};

// Check if contact number already exists
export const checkContactExists = async (contact: string, excludeId?: string): Promise<boolean> => {
  try {
    const membersRef = ref(database, MEMBERS_REF);
    const contactQuery = query(membersRef, orderByChild('contact'), equalTo(contact));
    const snapshot = await get(contactQuery);
    
    if (!snapshot.exists()) return false;
    
    // If excludeId is provided, check if the found member is different
    if (excludeId) {
      const members = snapshot.val();
      for (const [key, member] of Object.entries(members)) {
        if (key !== excludeId) {
          return true;
        }
      }
      return false;
    }
    
    return true;
  } catch (error) {
    console.error('Error checking contact:', error);
    throw error;
  }
};

// Create a new member
export const createMember = async (memberData: MemberFormData): Promise<string> => {
  try {
    // Check for duplicates
    const cardExists = await checkCardNumberExists(memberData.card_no);
    if (cardExists) {
      throw new Error('Card number already exists');
    }
    
    const contactExists = await checkContactExists(memberData.contact);
    if (contactExists) {
      throw new Error('Contact number already exists');
    }
    
    // Create member
    const membersRef = ref(database, MEMBERS_REF);
    const newMemberRef = push(membersRef);
    
    const firebaseData = memberToFirebase(memberData);
    await set(newMemberRef, firebaseData);
    
    return newMemberRef.key!;
  } catch (error) {
    console.error('Error creating member:', error);
    throw error;
  }
};

// Get all members with optional filtering
export const getMembers = async (filters?: {
  dateFrom?: string;
  dateTo?: string;
  search?: string;
  searchType?: 'name' | 'contact' | 'card_no';
}): Promise<Member[]> => {
  try {
    const membersRef = ref(database, MEMBERS_REF);
    let queryRef = query(membersRef, orderByKey());
    
    const snapshot = await get(queryRef);
    
    if (!snapshot.exists()) {
      return [];
    }
    
    let members: Member[] = [];
    snapshot.forEach((childSnapshot) => {
      members.push(snapshotToMember(childSnapshot));
    });
    
    // Apply filters
    if (filters) {
      // Date filtering
      if (filters.dateFrom) {
        const fromDate = new Date(filters.dateFrom);
        members = members.filter(member => {
          const memberDate = new Date(member.created_at!);
          return memberDate >= fromDate;
        });
      }
      
      if (filters.dateTo) {
        const toDate = new Date(filters.dateTo);
        toDate.setHours(23, 59, 59, 999); // End of day
        members = members.filter(member => {
          const memberDate = new Date(member.created_at!);
          return memberDate <= toDate;
        });
      }
      
      // Search filtering
      if (filters.search) {
        const searchTerm = filters.search.toLowerCase();
        members = members.filter(member => {
          switch (filters.searchType) {
            case 'contact':
              return member.contact.toLowerCase().includes(searchTerm);
            case 'card_no':
              return member.card_no.toLowerCase().includes(searchTerm);
            case 'name':
            default:
              return member.name.toLowerCase().includes(searchTerm);
          }
        });
      }
    }
    
    // Sort by creation date (newest first)
    members.sort((a, b) => {
      const dateA = new Date(a.created_at!);
      const dateB = new Date(b.created_at!);
      return dateB.getTime() - dateA.getTime();
    });
    
    return members;
  } catch (error) {
    console.error('Error getting members:', error);
    throw error;
  }
};

// Get member by ID
export const getMemberById = async (id: string): Promise<Member | null> => {
  try {
    const memberRef = ref(database, `${MEMBERS_REF}/${id}`);
    const snapshot = await get(memberRef);
    
    if (!snapshot.exists()) {
      return null;
    }
    
    return snapshotToMember(snapshot);
  } catch (error) {
    console.error('Error getting member by ID:', error);
    throw error;
  }
};

// Update member
export const updateMember = async (id: string, memberData: Partial<MemberFormData>): Promise<void> => {
  try {
    // Check for duplicates if card_no or contact is being updated
    if (memberData.card_no) {
      const cardExists = await checkCardNumberExists(memberData.card_no, id);
      if (cardExists) {
        throw new Error('Card number already exists');
      }
    }
    
    if (memberData.contact) {
      const contactExists = await checkContactExists(memberData.contact, id);
      if (contactExists) {
        throw new Error('Contact number already exists');
      }
    }
    
    const memberRef = ref(database, `${MEMBERS_REF}/${id}`);
    const updateData = {
      ...memberData,
      updated_at: new Date().toISOString()
    };
    
    await fbUpdate(memberRef, updateData);
  } catch (error) {
    console.error('Error updating member:', error);
    throw error;
  }
};

// Delete member
export const deleteMember = async (id: string): Promise<void> => {
  try {
    const memberRef = ref(database, `${MEMBERS_REF}/${id}`);
    await fbRemove(memberRef);
  } catch (error) {
    console.error('Error deleting member:', error);
    throw error;
  }
};