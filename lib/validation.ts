import { z } from 'zod';

export const memberSchema = z.object({
  card_no: z.string().min(1, 'Card number is required').max(50, 'Card number too long'),
  name: z.string().min(1, 'Name is required').max(100, 'Name too long'),
  contact: z.string().min(1, 'Contact is required').max(20, 'Contact too long'),
  type: z.string().default('Discount'),
  level: z.string().default('HICAA'),
  discount: z.number().min(0).max(1000).default(100),
  birthday: z.string().optional(),
  gender: z.string().optional(),
  issued_store: z.string().default('iCom Square, Kuching'),
  mobile_number: z.string().optional(),
  address: z.string().optional(),
  remark: z.string().optional(),
  per_use_card: z.string().default('Nil'),
  allow_credit: z.boolean().default(false),
  lunar_birthday: z.string().optional(),
  expiry_date: z.string().optional(),
  email: z.string().email('Invalid email format').optional().or(z.literal('')),
  salesperson: z.string().optional(),
  profile_image: z.string().optional(),
});

export type MemberFormData = z.infer<typeof memberSchema>;
