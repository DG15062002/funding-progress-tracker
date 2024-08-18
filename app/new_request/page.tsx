'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation'; // Import useRouter hook
import { PageContainer, FormContainer, Input, Textarea, ButtonContainer, Button, CloseButton } from './NewRequestStyles';

export default function NewRequest() {
  const [email, setEmail] = useState('');
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [daysDue, setDaysDue] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const router = useRouter(); // Initialize useRouter hook

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    setSuccess(null);

    try {
      const response = await fetch('/api/funding-requests', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, amount, description, daysDue }),
      });

      const data = await response.json();
      
      if (response.ok) {
        setSuccess('Funding request added successfully!');
        router.push('/dashboard'); 
      } else {
        setError(data.error || 'Failed to add funding request.');
      }

      console.log(data);
    } catch (error) {
      setError('An error occurred while submitting the request.');
      console.error('Error:', error);
    }
  };

  return (
    <PageContainer>
      <FormContainer>
        <h1 className="text-2xl font-bold mb-4">New Funding Request</h1>
        {error && <p className="text-red-500">{error}</p>}
        {success && <p className="text-green-500">{success}</p>}
        <form onSubmit={handleSubmit}>
          <label>
            Investor Email:
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </label>
          <label>
            Amount:
            <Input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
            />
          </label>
          <label>
            Description:
            <Textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              required
            />
          </label>
          <label>
            Number of Days Due/Deadline:
            <Input
              type="date"
              value={daysDue}
              onChange={(e) => setDaysDue(e.target.value)}
              required
            />
          </label>
          <ButtonContainer>
            <Button type="submit">Submit</Button>
            <CloseButton onClick={() => window.history.back()}>Go Back</CloseButton>
          </ButtonContainer>
        </form>
      </FormContainer>
    </PageContainer>
  );
}
 