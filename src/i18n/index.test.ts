import { site } from '../site';
import { describe, expect, it } from 'vitest';
import { mailtoHref, whatsappHref } from './index';

describe('mailtoHref', () => {
  it('prefills subject and body in each language', () => {
    expect(mailtoHref('es')).toBe(
      'mailto:jorgeretamalaburto@gmail.com?subject=Proyecto%20freelance&body=Hola%20Jorge%2C%0A%0A',
    );
    expect(mailtoHref('en')).toBe(
      'mailto:jorgeretamalaburto@gmail.com?subject=Freelance%20project&body=Hi%20Jorge%2C%0A%0A',
    );
  });

  it('encodes spaces as %20, not +, so mail clients show them as spaces', () => {
    expect(mailtoHref('es')).not.toContain('+');
  });
});

describe('whatsappHref', () => {
  it('opens a chat with the site number and a prefilled greeting in each language', () => {
    expect(whatsappHref('es')).toBe('https://wa.me/56945581138?text=Hola%20Jorge%2C%20');
    expect(whatsappHref('en')).toBe('https://wa.me/56945581138?text=Hi%20Jorge%2C%20');
  });
});

describe('site.whatsappDisplay', () => {
  it('shows the same number the WhatsApp link uses', () => {
    expect(site.whatsappDisplay.replace(/\D/g, '')).toBe(site.whatsapp);
  });
});
