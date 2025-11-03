import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import Header from '../Header.vue';

describe('Header component', () => {
  it('renders the title passed as prop', () => {
    const wrapper = mount(Header, {
      props: {
        title: 'Te lo Vendo',
      },
    });

    expect(wrapper.text()).toContain('Te lo Vendo');
  });

  it('accepts both title and color props', () => {
    const wrapper = mount(Header, {
      props: {
        title: 'Carrito Digital',
        color: '#ff5722',
      },
    });

    const headerEl = wrapper.get('[data-testid="app-header"]');
    expect(headerEl.text()).toBe('Carrito Digital');
    expect(headerEl.attributes('style')).toContain('rgb(255, 87, 34)');
  });
});
