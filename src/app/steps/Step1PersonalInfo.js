import React from 'react';
import { useForm } from 'react-hook-form';
import { useFormStore } from '../../store/formStore';

const Step1PersonalInfo = () => {
  const { data, setData, setStep } = useFormStore();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      fullName: data.fullName,
      email: data.email,
      phone: data.phone,
    },
  });

  const onSubmit = (values) => {
    setData(values);
    setStep(2);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <h2>Step 1: Personal Information</h2>
      <div>
        <label>Full Name *</label>
        <input {...register('fullName', { required: 'Full Name is required' })} />
        {errors.fullName && <span>{errors.fullName.message}</span>}
      </div>
      <div>
        <label>Email *</label>
        <input {...register('email', {
          required: 'Email is required',
          pattern: {
            value: /^[^@\s]+@[^@\s]+\.[^@\s]+$/,
            message: 'Invalid email format',
          },
        })} />
        {errors.email && <span>{errors.email.message}</span>}
      </div>
      <div>
        <label>Phone Number</label>
        <input {...register('phone')} />
      </div>
      <button type="submit">Next</button>
    </form>
  );
};

export default Step1PersonalInfo;
