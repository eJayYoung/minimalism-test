import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import MyPage from './MyPage'

describe('MyPage', () => {
  const renderWithRouter = () => {
    return render(
      <MemoryRouter>
        <MyPage />
      </MemoryRouter>
    )
  }

  describe('渲染测试', () => {
    it('应该正确渲染个人信息区域', () => {
      renderWithRouter()
      expect(document.querySelector('.profile-section')).toBeInTheDocument()
    })

    it('应该正确渲染头像', () => {
      renderWithRouter()
      expect(screen.getByText('物')).toBeInTheDocument()
    })

    it('应该正确渲染昵称', () => {
      renderWithRouter()
      expect(screen.getByText('我的物品')).toBeInTheDocument()
    })

    it('应该正确渲染物品数量统计', () => {
      renderWithRouter()
      expect(screen.getByText('共 0 件物品')).toBeInTheDocument()
    })
  })

  describe('分类管理入口', () => {
    it('应该显示分类列表标题', () => {
      renderWithRouter()
      expect(screen.getByText('分类')).toBeInTheDocument()
    })

    it('应该显示分类管理入口链接', () => {
      renderWithRouter()
      const link = screen.getByText('分类管理')
      expect(link).toBeInTheDocument()
      expect(link.tagName).toBe('A')
    })

    it('分类管理链接应该指向/categories', () => {
      renderWithRouter()
      const link = screen.getByText('分类管理')
      expect(link).toHaveAttribute('href', '/categories')
    })
  })

  describe('关于部分', () => {
    it('应该显示关于列表标题', () => {
      renderWithRouter()
      expect(screen.getByText('关于')).toBeInTheDocument()
    })

    it('应该显示关于应用选项', () => {
      renderWithRouter()
      expect(screen.getByText('关于应用')).toBeInTheDocument()
    })

    it('应该显示使用帮助选项', () => {
      renderWithRouter()
      expect(screen.getByText('使用帮助')).toBeInTheDocument()
    })
  })

  describe('布局和样式', () => {
    it('应该包含my-page容器类', () => {
      renderWithRouter()
      expect(document.querySelector('.my-page')).toBeInTheDocument()
    })

    it('个人信息区域应该包含avatar元素', () => {
      renderWithRouter()
      expect(document.querySelector('.avatar')).toBeInTheDocument()
    })

    it('个人信息区域应该包含nickname元素', () => {
      renderWithRouter()
      expect(document.querySelector('.nickname')).toBeInTheDocument()
    })

    it('个人信息区域应该包含stats元素', () => {
      renderWithRouter()
      expect(document.querySelector('.stats')).toBeInTheDocument()
    })
  })
})
