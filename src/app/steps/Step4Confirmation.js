import React from 'react';
import { useFormStore } from '../../store/formStore';

const Step4Confirmation = () => {
  const { data, setStep, reset } = useFormStore();
  const [submitted, setSubmitted] = React.useState(false);

  const handleBack = () => setStep(3);
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Registration Data:', data);
    setSubmitted(true);
    reset();
  };

  if (submitted) {
    return <div><h2>Success!</h2><p>Your registration is complete.</p></div>;
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Step 4: Confirmation</h2>
      <div>
        <strong>Full Name:</strong> {data.fullName}<br />
        <strong>Email:</strong> {data.email}<br />
        <strong>Phone:</strong> {data.phone}<br />
        <strong>Street:</strong> {data.street}<br />
        <strong>City:</strong> {data.city}<br />
        <strong>Zip:</strong> {data.zip}<br />
        <strong>Country:</strong> {data.country}<br />
        <strong>Username:</strong> {data.username}<br />
      </div>
      <button type="button" onClick={handleBack}>Back</button>
      <button type="submit">Submit</button>
    </form>
  );
};

export default Step4Confirmation;
