import '@testing-library/jest-dom'
import { vi, beforeEach } from 'vitest'
import React from 'react'

// Mock antd-mobile components
vi.mock('antd-mobile', () => ({
  SearchBar: ({ placeholder, value, onChange }: any) =>
    React.createElement('input', {
      'data-testid': 'search-bar',
      placeholder,
      value: value || '',
      onChange: (e: any) => onChange?.(e.target.value),
    }),
  Tabs: Object.assign(
    ({ activeKey, onChange, children }: any) =>
      React.createElement('div', { 'data-testid': 'tabs', 'data-active-key': activeKey }, children),
    {
      Tab: ({ title, children }: any) =>
        React.createElement('div', { 'data-testid': 'tab-item', 'data-title': title }, children),
    }
  ),
  Grid: Object.assign(
    ({ columns, gap, children, className }: any) =>
      React.createElement('div', { 'data-testid': 'grid', 'data-columns': columns, className }, children),
    {
      Item: ({ children }: any) => React.createElement('div', { 'data-testid': 'grid-item' }, children),
    }
  ),
  PullToRefresh: ({ onRefresh, children }: any) =>
    React.createElement('div', { 'data-testid': 'pull-to-refresh' }, children),
  Dialog: Object.assign(
    ({ visible, onClose, title, content }: any) =>
      visible
        ? React.createElement('div', { 'data-testid': 'dialog', role: 'dialog' },
            title && React.createElement('div', { 'data-testid': 'dialog-title' }, title),
            React.createElement('div', { 'data-testid': 'dialog-content' }, content),
            onClose && React.createElement('button', { 'data-testid': 'dialog-close', onClick: onClose }, '关闭')
          )
        : null,
    {
      confirm: vi.fn(({ content, onConfirm }: any) => {
        if (onConfirm) onConfirm()
      }),
    }
  ),
  ActionSheet: ({ visible, actions, onClose, extra }: any) =>
    visible
      ? React.createElement('div', { 'data-testid': 'action-sheet' },
          extra && React.createElement('div', { 'data-testid': 'action-sheet-extra' }, extra),
          actions?.map((action: any) =>
            React.createElement('button', {
              key: action.key,
              'data-testid': `action-${action.key}`,
              onClick: () => {
                action.onClick?.()
                onClose?.()
              },
            }, action.text)
          )
        )
      : null,
  Input: ({ placeholder, value, onChange }: any) =>
    React.createElement('input', {
      'data-testid': 'input',
      placeholder,
      value: value || '',
      onChange: (e: any) => onChange?.(e.target.value),
    }),
  List: Object.assign(
    ({ header, children }: any) =>
      React.createElement('div', { 'data-testid': 'list', 'data-header': header }, children),
    {
      Item: ({ children, arrow, prefix, extra, onClick }: any) =>
        React.createElement('div', {
          'data-testid': 'list-item',
          'data-arrow': arrow,
          onClick,
        },
          prefix && React.createElement('span', { 'data-testid': 'list-item-prefix' }, prefix),
          children,
          extra && React.createElement('span', { 'data-testid': 'list-item-extra' }, extra)
        ),
    }
  ),
  Badge: ({ color, children }: any) =>
    React.createElement('span', { 'data-testid': 'badge', 'data-color': color }, children),
  TabBar: Object.assign(
    ({ activeKey, onChange, children }: any) =>
      React.createElement('div', { 'data-testid': 'tab-bar', 'data-active-key': activeKey, onChange }, children),
    {
      Item: ({ itemKey, icon, title }: any) =>
        React.createElement('button', {
          'data-testid': `tab-bar-item-${itemKey}`,
          onClick: () => {
            const parent = document.querySelector('[data-testid="tab-bar"]')
            const onChangeFn = (parent as any)?.onChange
            onChangeFn?.(itemKey)
          },
        }, icon, title),
    }
  ),
}))

// Mock antd-mobile-icons
vi.mock('antd-mobile-icons', () => ({
  AddOutline: () => React.createElement('span', { 'data-testid': 'add-icon' }, '+'),
  AppOutline: () => React.createElement('span', { 'data-testid': 'app-icon' }, 'App'),
  UserOutline: () => React.createElement('span', { 'data-testid': 'user-icon' }, 'User'),
}))

// Mock react-router-dom
const mockNavigate = vi.fn()
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom')
  return {
    ...actual,
    useNavigate: () => mockNavigate,
    useLocation: () => ({ pathname: '/' }),
  }
})

// Reset mocks before each test
beforeEach(() => {
  vi.clearAllMocks()
})
