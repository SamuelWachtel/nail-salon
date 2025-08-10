import { useState, useEffect } from 'react';
import { 
  servicesApi, 
  teamApi, 
  contactApi, 
  reservationApi,
  TimeSlot
} from '../services/api';

// Generic hook for any API data
export function useApiData<T>(
  fetchFunction: () => Promise<T[]>
) {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        const result = await fetchFunction();
        setData(result);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [fetchFunction]);

  const refetch = async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await fetchFunction();
      setData(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return { data, loading, error, refetch };
}

// Specific hooks for each data type
export function useServices() {
  return useApiData(servicesApi.getAll);
}

export function useAddOns() {
  return useApiData(servicesApi.getAddOns);
}

export function useTeamMembers() {
  return useApiData(teamApi.getAll);
}

export function useContactInfo() {
  return useApiData(contactApi.getInfo);
}

export function useSocialLinks() {
  return useApiData(contactApi.getSocialLinks);
}

export function useWorkingHours() {
  return useApiData(reservationApi.getWorkingHours);
}

// Hook for time slots with date dependency
export function useTimeSlots(date: string) {
  const [timeSlots, setTimeSlots] = useState<TimeSlot[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!date) return;

    const fetchTimeSlots = async () => {
      try {
        setLoading(true);
        setError(null);
        const result = await reservationApi.getTimeSlots(date);
        setTimeSlots(result);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchTimeSlots();
  }, [date]);

  return { timeSlots, loading, error };
}

// Hook for form submissions
export function useFormSubmission() {
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submitContactForm = async (formData: any) => {
    try {
      setSubmitting(true);
      setError(null);
      setSuccess(false);
      
      const result = await contactApi.submitForm(formData);
      
      if (result.success) {
        setSuccess(true);
        return result;
      } else {
        throw new Error(result.message || 'Submission failed');
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An error occurred';
      setError(errorMessage);
      throw err;
    } finally {
      setSubmitting(false);
    }
  };

  const submitReservation = async (reservationData: any) => {
    try {
      setSubmitting(true);
      setError(null);
      setSuccess(false);
      
      const result = await reservationApi.submitReservation(reservationData);
      
      if (result.success) {
        setSuccess(true);
        return result;
      } else {
        throw new Error(result.message || 'Reservation failed');
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An error occurred';
      setError(errorMessage);
      throw err;
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setSuccess(false);
    setError(null);
  };

  return {
    submitting,
    success,
    error,
    submitContactForm,
    submitReservation,
    resetForm
  };
}
