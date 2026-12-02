
import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Contact from '../pages/Contact.jsx';

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('Contact Component', () => {

  it('displays all required contact form fields', () => {
    render(<Contact />);

    expect(screen.getByLabelText(/first name/i)).toBeRequired();
    expect(screen.getByLabelText(/last name/i)).toBeRequired();
    expect(screen.getByLabelText(/contact number/i)).toBeRequired();
    expect(screen.getByLabelText(/email address/i)).toBeRequired();
    expect(screen.getByLabelText(/message/i)).toBeRequired();
  });

  it('submits the contact form successfully', async () => {
    const user = userEvent.setup();

    const mockFetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ message: 'Success' }),
    });

    vi.stubGlobal('fetch', mockFetch);

    render(<Contact />);

    await user.type(screen.getByLabelText(/first name/i), 'Mohammed');
    await user.type(screen.getByLabelText(/last name/i), 'Rasmil');
    await user.type(screen.getByLabelText(/contact number/i), '4161234567');
    await user.type(screen.getByLabelText(/email address/i), 'test@example.com');
    await user.type(screen.getByLabelText(/message/i), 'Testing my portfolio');

    await user.click(screen.getByRole('button', {
      name: /submit message/i,
    }));

    expect(await screen.findByRole('status')).toHaveTextContent(
      'Thank you! Your message has been submitted successfully.'
    );

    expect(mockFetch).toHaveBeenCalledWith(
      'http://localhost:5000/api/contacts/submit',
      expect.objectContaining({
        method: 'POST',
      })
    );

    expect(screen.getByLabelText(/first name/i)).toHaveValue('');
  });

  it('displays an error when the backend rejects submission', async () => {
    const user = userEvent.setup();

    const mockFetch = vi.fn().mockResolvedValue({
      ok: false,
      json: async () => ({
        message: 'Unable to submit your message.',
      }),
    });

    vi.stubGlobal('fetch', mockFetch);

    render(<Contact />);

    await user.type(screen.getByLabelText(/first name/i), 'Mohammed');
    await user.type(screen.getByLabelText(/last name/i), 'Rasmil');
    await user.type(screen.getByLabelText(/contact number/i), '4161234567');
    await user.type(screen.getByLabelText(/email address/i), 'test@example.com');
    await user.type(screen.getByLabelText(/message/i), 'Testing error handling');

    await user.click(screen.getByRole('button', {
      name: /submit message/i,
    }));

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Unable to submit your message.'
    );
  });

});
