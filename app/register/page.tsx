'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { memberSchema, MemberFormData } from '@/lib/validation';
import { createMember } from '@/lib/database';
import { User, Lock, ArrowLeft, Save, AlertCircle, CheckCircle } from 'lucide-react';
import Link from 'next/link';

export default function RegisterPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch
  } = useForm<MemberFormData>({
    resolver: zodResolver(memberSchema),
    defaultValues: {
      type: 'Discount',
      level: 'HICAA',
      discount: 100,
      issued_store: 'iCom Square, Kuching',
      per_use_card: 'Nil',
      allow_credit: false,
    }
  });

  const onSubmit = async (data: MemberFormData) => {
    setIsSubmitting(true);
    setSubmitStatus('idle');
    setErrorMessage('');

    try {
      await createMember(data);
      {
        setSubmitStatus('success');
        reset();
        // Auto-hide success message after 5 seconds
        setTimeout(() => setSubmitStatus('idle'), 5000);
      }
    } catch (error) {
      setSubmitStatus('error');
      setErrorMessage(error instanceof Error ? error.message : 'Registration failed');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link href="/" className="inline-flex items-center text-hicaa-primary hover:text-hicaa-secondary transition-colors mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Home
          </Link>
          <h1 className="text-4xl font-bold text-hicaa-dark mb-2">New Members</h1>
          <p className="text-gray-600">Register a new HICAA member with comprehensive details</p>
        </div>

        {/* Status Messages */}
        {submitStatus === 'success' && (
          <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center">
            <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
            <span className="text-green-700">Member registered successfully!</span>
          </div>
        )}

        {submitStatus === 'error' && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center">
            <AlertCircle className="h-5 w-5 text-red-500 mr-3" />
            <span className="text-red-700">{errorMessage}</span>
          </div>
        )}

        {/* Registration Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          <div className="card">
            <div className="card-body">
              <div className="grid lg:grid-cols-2 gap-8">
                {/* Left Column */}
                <div className="space-y-6">
                  {/* Profile Image Section */}
                  <div className="text-center">
                    <div className="w-24 h-24 bg-gray-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                      <User className="h-12 w-12 text-gray-400" />
                    </div>
                    <button
                      type="button"
                      className="btn-primary text-sm px-4 py-2"
                    >
                      Change image
                    </button>
                  </div>

                  {/* Basic Information */}
                  <div className="space-y-4">
                    <div>
                      <label className="form-label">Card No. *</label>
                      <input
                        {...register('card_no')}
                        className="form-input"
                        placeholder="Enter card number"
                      />
                      {errors.card_no && (
                        <p className="text-red-500 text-sm mt-1">{errors.card_no.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="form-label">Name *</label>
                      <input
                        {...register('name')}
                        className="form-input"
                        placeholder="Enter full name"
                      />
                      {errors.name && (
                        <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="form-label">Contact *</label>
                      <input
                        {...register('contact')}
                        className="form-input"
                        placeholder="Enter contact number"
                      />
                      {errors.contact && (
                        <p className="text-red-500 text-sm mt-1">{errors.contact.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="form-label">Type</label>
                      <select {...register('type')} className="form-select">
                        <option value="Discount">Discount</option>
                        <option value="Premium">Premium</option>
                        <option value="VIP">VIP</option>
                      </select>
                    </div>

                    <div>
                      <label className="form-label">Level</label>
                      <select {...register('level')} className="form-select">
                        <option value="HICAA">HICAA</option>
                        <option value="Gold">Gold</option>
                        <option value="Platinum">Platinum</option>
                      </select>
                    </div>

                    <div>
                      <label className="form-label">Discount</label>
                      <input
                        {...register('discount', { valueAsNumber: true })}
                        type="number"
                        className="form-input"
                        placeholder="100"
                      />
                    </div>

                    <div>
                      <label className="form-label">Birthday</label>
                      <input
                        {...register('birthday')}
                        type="date"
                        className="form-input"
                      />
                    </div>

                    <div>
                      <label className="form-label">Gender</label>
                      <select {...register('gender')} className="form-select">
                        <option value="">Select gender</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label className="form-label">Issued Store</label>
                      <input
                        {...register('issued_store')}
                        className="form-input"
                        placeholder="iCom Square, Kuching"
                      />
                    </div>

                    <div>
                      <label className="form-label">手机号码 (Mobile Number)</label>
                      <input
                        {...register('mobile_number')}
                        className="form-input"
                        placeholder="Enter mobile number"
                      />
                    </div>

                    <div>
                      <label className="form-label">Address</label>
                      <textarea
                        {...register('address')}
                        className="form-input"
                        rows={3}
                        placeholder="Enter address"
                      />
                    </div>

                    <div>
                      <label className="form-label">Remark</label>
                      <textarea
                        {...register('remark')}
                        className="form-input"
                        rows={2}
                        placeholder="Additional remarks"
                      />
                    </div>
                  </div>
                </div>

                {/* Right Column */}
                <div className="space-y-6">
                  {/* Password Section */}
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center">
                      <Lock className="h-5 w-5 text-gray-400 mr-3" />
                      <span className="text-gray-700">No Password</span>
                    </div>
                    <button
                      type="button"
                      className="text-hicaa-primary hover:text-hicaa-secondary font-medium"
                    >
                      EDIT
                    </button>
                  </div>

                  {/* Additional Information */}
                  <div className="space-y-4">
                    <div>
                      <label className="form-label">Per-use Card</label>
                      <select {...register('per_use_card')} className="form-select">
                        <option value="Nil">Nil</option>
                        <option value="Yes">Yes</option>
                        <option value="No">No</option>
                      </select>
                    </div>

                    <div className="flex items-center">
                      <input
                        {...register('allow_credit')}
                        type="checkbox"
                        className="h-4 w-4 text-hicaa-primary focus:ring-hicaa-primary border-gray-300 rounded"
                      />
                      <label className="ml-2 text-sm text-gray-700">Allow Credit</label>
                    </div>

                    <div>
                      <label className="form-label">Lunar Birthday</label>
                      <input
                        {...register('lunar_birthday')}
                        type="date"
                        className="form-input"
                      />
                    </div>

                    <div>
                      <label className="form-label">Expiry Date</label>
                      <input
                        {...register('expiry_date')}
                        type="date"
                        className="form-input"
                      />
                    </div>

                    <div>
                      <label className="form-label">Email</label>
                      <input
                        {...register('email')}
                        type="email"
                        className="form-input"
                        placeholder="Enter email address"
                      />
                      {errors.email && (
                        <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="form-label">Salesperson</label>
                      <select {...register('salesperson')} className="form-select">
                        <option value="">Select salesperson</option>
                        <option value="John Doe">John Doe</option>
                        <option value="Jane Smith">Jane Smith</option>
                        <option value="Mike Johnson">Mike Johnson</option>
                        <option value="Sarah Wilson">Sarah Wilson</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Form Actions */}
          <div className="flex flex-col sm:flex-row gap-4 justify-between items-center">
            <button
              type="button"
              className="btn-secondary w-full sm:w-auto"
              onClick={() => reset()}
            >
              CANCEL
            </button>
            
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-success w-full sm:w-auto flex items-center justify-center"
            >
              {isSubmitting ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Registering...
                </>
              ) : (
                <>
                  <Save className="h-4 w-4 mr-2" />
                  NEW
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
