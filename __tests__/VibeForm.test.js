import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import VibeForm from '@/components/VibeForm';
import '@testing-library/jest-dom';

// Mock global fetch infrastructure
global.fetch = jest.fn();

describe('VibeForm Frontend Component', () => {
  it('should display the summary output box upon a successful API resolution', async () => {
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        success: true,
        summary: 'Strategic alignment is currently failing.',
      }),
    });

    render(<VibeForm />);

    // Query interactive inputs
    const urlInput = screen.getByLabelText(/Article URL/i);
    const submitButton = screen.getByRole('button', { name: /Generate Summary/i });

    // Simulate input data typing and submission event
    fireEvent.change(urlInput, { target: { value: 'https://hbr.org/strategy-post' } });
    fireEvent.click(submitButton);

    // Verify UI reacts accurately to network responses
    await waitFor(() => {
      expect(screen.getByText('Vibe Check Output')).toBeInTheDocument();
      expect(screen.getByText('Strategic alignment is currently failing.')).toBeInTheDocument();
    });
  });
});