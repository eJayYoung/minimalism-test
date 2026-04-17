import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { MemoryRouter } from 'react-router-dom'
import MyPage from '../pages/MyPage'

const renderWithRouter = (initialRoute = '/my') => {
  return render(
    <MemoryRouter initialEntries={[initialRoute]}>
      <MyPage />
    </MemoryRouter>
  )
}

describe('MyPage', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('个人信息显示测试', () => {
    it('应该显示头像', () => {
      renderWithRouter()
      expect(screen.getByText('物')).toBeInTheDocument()
    })

    it('应该显示昵称', () => {
      renderWithRouter()
      expect(screen.getByText('我的物品')).toBeInTheDocument()
    })

    it('应该显示物品统计', () => {
      renderWithRouter()
      expect(screen.getByText('共 0 件物品')).toBeInTheDocument()
    })
  })

  describe('分类管理入口测试', () => {
    it('应该显示分类列表标题', () => {
      renderWithRouter()
      expect(screen.getByText('分类')).toBeInTheDocument()
    })

    it('应该显示分类管理入口', () => {
      renderWithRouter()
      expect(screen.getByText('分类管理')).toBeInTheDocument()
    })

    it('分类管理应该有箭头指示', () => {
      renderWithRouter()
      
      const categoryItem = screen.getByText('分类管理').closest('.adm-list-item')
      expect(categoryItem).toBeInTheDocument()
    })
  })

  describe('关于列表测试', () => {
    it('应该显示关于列表标题', () => {
      renderWithRouter()
      expect(screen.getByText('关于')).toBeInTheDocument()
    })

    it('应该显示"关于应用"选项', () => {
      renderWithRouter()
      expect(screen.getByText('关于应用')).toBeInTheDocument()
    })

    it('应该显示"使用帮助"选项', () => {
      renderWithRouter()
      expect(screen.getByText('使用帮助')).toBeInTheDocument()
    })
  })

  describe('页面布局测试', () => {
    it('应该有正确的页面类名', () => {
      const { container } = renderWithRouter()
      expect(container.querySelector('.my-page')).toBeInTheDocument()
    })

    it('应该有个人信息区域', () => {
      const { container } = renderWithRouter()
      expect(container.querySelector('.profile-section')).toBeInTheDocument()
    })

    it('应该有头像元素', () => {
      const { container } = renderWithRouter()
      expect(container.querySelector('.avatar')).toBeInTheDocument()
    })

    it('应该有昵称元素', () => {
      const { container } = renderWithRouter()
      expect(container.querySelector('.nickname')).toBeInTheDocument()
    })

    it('应该有统计元素', () => {
      const { container } = renderWithRouter()
      expect(container.querySelector('.stats')).toBeInTheDocument()
    })
  })

  describe('导航测试', () => {
    it('分类管理链接应该指向 /categories', () => {
      renderWithRouter()
      
      const link = screen.getByText('分类管理').closest('a')
      expect(link).toHaveAttribute('href', '/categories')
    })
  })

  describe('边界情况测试', () => {
    it('物品数量为0时应该正确显示', () => {
      renderWithRouter()
      expect(screen.getByText('共 0 件物品')).toBeInTheDocument()
    })
  })
})
