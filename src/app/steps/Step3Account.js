import React from 'react';
import { useForm } from 'react-hook-form';
import { useFormStore } from '../../store/formStore';

const Step3Account = () => {
  const { data, setData, setStep } = useFormStore();
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: {
      username: data.username,
      password: data.password,
      confirmPassword: '',
    },
  });

  const password = watch('password');

  const onSubmit = (values) => {
    setData({ username: values.username, password: values.password });
    setStep(4);
  };

  const handleBack = () => setStep(2);

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <h2>Step 3: Account Credentials</h2>
      <div>
        <label>Username *</label>
        <input {...register('username', { required: 'Username is required' })} />
        {errors.username && <span>{errors.username.message}</span>}
      </div>
      <div>
        <label>Password *</label>
        <input type="password" {...register('password', {
          required: 'Password is required',
          minLength: {
            value: 8,
            message: 'Password must be at least 8 characters',
          },
        })} />
        {errors.password && <span>{errors.password.message}</span>}
      </div>
      <div>
        <label>Confirm Password *</label>
        <input type="password" {...register('confirmPassword', {
          required: 'Confirm Password is required',
          validate: (value) => value === password || 'Passwords do not match',
        })} />
        {errors.confirmPassword && <span>{errors.confirmPassword.message}</span>}
      </div>
      <button type="button" onClick={handleBack}>Back</button>
      <button type="submit">Next</button>
    </form>
  );
};

export default Step3Account;
