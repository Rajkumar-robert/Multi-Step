import React from 'react';
import { useFormStore } from '../store/formStore';
import Step1PersonalInfo from './steps/Step1PersonalInfo';
import Step2Address from './steps/Step2Address';
import Step3Account from './steps/Step3Account';
import Step4Confirmation from './steps/Step4Confirmation';

const steps = [
  'Personal Info',
  'Address',
  'Account',
  'Confirmation',
];

const MultiStepForm = () => {
  const { step } = useFormStore();

  return (
    <div style={{ maxWidth: 400, margin: '0 auto', padding: 20 }}>
      <div style={{ marginBottom: 20 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          {steps.map((label, idx) => (
            <div key={label} style={{
              fontWeight: step === idx + 1 ? 'bold' : 'normal',
              color: step === idx + 1 ? '#0070f3' : '#888',
            }}>
              {label}
            </div>
          ))}
        </div>
        <div style={{ height: 4, background: '#eee', marginTop: 8 }}>
          <div style={{ width: `${(step - 1) / (steps.length - 1) * 100}%`, height: '100%', background: '#0070f3', transition: 'width 0.3s' }} />
        </div>
      </div>
      {step === 1 && <Step1PersonalInfo />}
      {step === 2 && <Step2Address />}
      {step === 3 && <Step3Account />}
      {step === 4 && <Step4Confirmation />}
    </div>
  );
};

export default MultiStepForm;
