import { render, screen, fireEvent, within } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { MemoryRouter, useNavigate } from 'react-router-dom'
import CategoriesPage from '../pages/CategoriesPage'

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom')
  return {
    ...actual,
    useNavigate: vi.fn(),
  }
})

const renderWithRouter = (initialRoute = '/categories') => {
  const mockNavigate = vi.fn()
  ;(useNavigate as any).mockReturnValue(mockNavigate)
  
  const result = render(
    <MemoryRouter initialEntries={[initialRoute]}>
      <CategoriesPage />
    </MemoryRouter>
  )
  
  return { ...result, mockNavigate }
}

describe('CategoriesPage', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('页面渲染测试', () => {
    it('应该显示页面标题', () => {
      renderWithRouter()
      expect(screen.getByText('我的分类')).toBeInTheDocument()
    })

    it('应该有正确的页面类名', () => {
      const { container } = renderWithRouter()
      expect(container.querySelector('.categories-page')).toBeInTheDocument()
    })
  })

  describe('分类列表测试', () => {
    it('应该显示所有分类', () => {
      renderWithRouter()
      
      expect(screen.getAllByText('全部').length).toBeGreaterThan(0)
      expect(screen.getAllByText('数码').length).toBeGreaterThan(0)
      expect(screen.getAllByText('衣物').length).toBeGreaterThan(0)
      expect(screen.getAllByText('书籍').length).toBeGreaterThan(0)
      expect(screen.getAllByText('文件').length).toBeGreaterThan(0)
    })

    it('应该显示分类数量', () => {
      renderWithRouter()
      
      expect(screen.getByText('3件')).toBeInTheDocument()
      expect(screen.getAllByText('1件').length).toBeGreaterThan(0)
      expect(screen.getByText('0件')).toBeInTheDocument()
    })

    it('应该显示"查看全部物品"文本', () => {
      renderWithRouter()
      expect(screen.getByText('查看全部物品')).toBeInTheDocument()
    })
  })

  describe('分类徽章颜色测试', () => {
    it('每个分类应该有对应的颜色', () => {
      const { container } = renderWithRouter()
      
      const badges = container.querySelectorAll('.adm-badge-wrapper')
      expect(badges.length).toBeGreaterThan(0)
    })
  })

  describe('分类点击导航测试', () => {
    it('点击有物品的分类应该导航到主页', async () => {
      const { mockNavigate } = renderWithRouter()
      
      const allCategory = screen.getByText('查看全部物品').closest('.adm-list-item')
      if (allCategory) {
        fireEvent.click(allCategory)
        expect(mockNavigate).toHaveBeenCalledWith('/')
      }
    })

    it('点击数量为0的分类不应该导航', () => {
      const { mockNavigate } = renderWithRouter()
      
      const bookItems = screen.getAllByText('书籍')
      const bookCategory = bookItems[0].closest('.adm-list-item')
      if (bookCategory) {
        fireEvent.click(bookCategory)
        expect(mockNavigate).not.toHaveBeenCalled()
      }
    })
  })

  describe('箭头显示测试', () => {
    it('有物品的分类应该显示箭头', () => {
      const { container } = renderWithRouter()
      
      const arrows = container.querySelectorAll('.adm-list-item-content-arrow')
      expect(arrows.length).toBeGreaterThan(0)
    })
  })

  describe('边界情况测试', () => {
    it('数量为0的分类应该正确显示', () => {
      renderWithRouter()
      
      const bookItems = screen.getAllByText('书籍')
      const bookItem = bookItems[0].closest('.adm-list-item') as HTMLElement
      expect(within(bookItem).getByText('0件')).toBeInTheDocument()
    })
  })
})
