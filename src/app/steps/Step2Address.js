import React from 'react';
import { useForm } from 'react-hook-form';
import { useFormStore } from '../../store/formStore';

const countries = ['United States', 'Canada', 'United Kingdom', 'Australia', 'Other'];

const Step2Address = () => {
  const { data, setData, setStep } = useFormStore();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      street: data.street,
      city: data.city,
      zip: data.zip,
      country: data.country,
    },
  });

  const onSubmit = (values) => {
    setData(values);
    setStep(3);
  };

  const handleBack = () => setStep(1);

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <h2>Step 2: Address Details</h2>
      <div>
        <label>Street Address *</label>
        <input {...register('street', { required: 'Street Address is required' })} />
        {errors.street && <span>{errors.street.message}</span>}
      </div>
      <div>
        <label>City *</label>
        <input {...register('city', { required: 'City is required' })} />
        {errors.city && <span>{errors.city.message}</span>}
      </div>
      <div>
        <label>Zip Code *</label>
        <input {...register('zip', {
          required: 'Zip Code is required',
          pattern: {
            value: /^\d+$/,
            message: 'Zip Code must be numeric',
          },
        })} />
        {errors.zip && <span>{errors.zip.message}</span>}
      </div>
      <div>
        <label>Country *</label>
        <select {...register('country', { required: 'Country is required' })}>
          <option value="">Select Country</option>
          {countries.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        {errors.country && <span>{errors.country.message}</span>}
      </div>
      <button type="button" onClick={handleBack}>Back</button>
      <button type="submit">Next</button>
    </form>
  );
};

export default Step2Address;
