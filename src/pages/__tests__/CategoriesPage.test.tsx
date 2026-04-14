import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import CategoriesPage from '../CategoriesPage'

// Mock useNavigate
const mockNavigate = vi.fn()
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom')
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  }
})

describe('CategoriesPage', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('渲染测试', () => {
    it('应该正确渲染分类页面', () => {
      render(
        <BrowserRouter>
          <CategoriesPage />
        </BrowserRouter>
      )
      expect(screen.getByTestId('list')).toBeInTheDocument()
    })

    it('应该渲染页面标题', () => {
      render(
        <BrowserRouter>
          <CategoriesPage />
        </BrowserRouter>
      )
      const list = screen.getByTestId('list')
      expect(list).toHaveAttribute('data-header', '我的分类')
    })

    it('应该渲染所有分类项', () => {
      render(
        <BrowserRouter>
          <CategoriesPage />
        </BrowserRouter>
      )
      const listItems = screen.getAllByTestId('list-item')
      expect(listItems.length).toBe(5) // 全部、数码、衣物、书籍、文件
    })
  })

  describe('分类项渲染测试', () => {
    it('应该渲染"全部"分类', () => {
      render(
        <BrowserRouter>
          <CategoriesPage />
        </BrowserRouter>
      )
      const listItems = screen.getAllByTestId('list-item')
      const allItem = listItems.find(item => item.textContent?.includes('查看全部物品'))
      expect(allItem).toBeDefined()
    })

    it('应该渲染"数码"分类', () => {
      render(
        <BrowserRouter>
          <CategoriesPage />
        </BrowserRouter>
      )
      const badges = screen.getAllByTestId('badge')
      const digitalBadge = badges.find(badge => badge.textContent === '数码')
      expect(digitalBadge).toBeDefined()
    })

    it('应该渲染"衣物"分类', () => {
      render(
        <BrowserRouter>
          <CategoriesPage />
        </BrowserRouter>
      )
      const badges = screen.getAllByTestId('badge')
      const clothesBadge = badges.find(badge => badge.textContent === '衣物')
      expect(clothesBadge).toBeDefined()
    })

    it('应该渲染"书籍"分类', () => {
      render(
        <BrowserRouter>
          <CategoriesPage />
        </BrowserRouter>
      )
      const badges = screen.getAllByTestId('badge')
      const booksBadge = badges.find(badge => badge.textContent === '书籍')
      expect(booksBadge).toBeDefined()
    })

    it('应该渲染"文件"分类', () => {
      render(
        <BrowserRouter>
          <CategoriesPage />
        </BrowserRouter>
      )
      const badges = screen.getAllByTestId('badge')
      const filesBadge = badges.find(badge => badge.textContent === '文件')
      expect(filesBadge).toBeDefined()
    })
  })

  describe('分类统计测试', () => {
    it('应该显示分类数量', () => {
      render(
        <BrowserRouter>
          <CategoriesPage />
        </BrowserRouter>
      )
      const extras = screen.getAllByTestId('list-item-extra')
      expect(extras.length).toBeGreaterThan(0)
    })

    it('应该正确显示各分类的数量', () => {
      render(
        <BrowserRouter>
          <CategoriesPage />
        </BrowserRouter>
      )
      // 根据代码中的数据：全部3件、数码1件、衣物1件、书籍0件、文件1件
      const extras = screen.getAllByTestId('list-item-extra')
      const counts = extras.map(el => el.textContent)
      expect(counts).toContain('3件')
      expect(counts).toContain('1件')
      expect(counts).toContain('0件')
    })
  })

  describe('徽章测试', () => {
    it('每个分类项应该有徽章', () => {
      render(
        <BrowserRouter>
          <CategoriesPage />
        </BrowserRouter>
      )
      const badges = screen.getAllByTestId('badge')
      expect(badges.length).toBe(5)
    })

    it('徽章应该有正确的颜色', () => {
      render(
        <BrowserRouter>
          <CategoriesPage />
        </BrowserRouter>
      )
      const badges = screen.getAllByTestId('badge')
      
      // 检查颜色属性
      expect(badges[0]).toHaveAttribute('data-color', '#1677ff') // 全部
      expect(badges[1]).toHaveAttribute('data-color', '#87d068') // 数码
      expect(badges[2]).toHaveAttribute('data-color', '#2db7f5') // 衣物
      expect(badges[3]).toHaveAttribute('data-color', '#f5317f') // 书籍
      expect(badges[4]).toHaveAttribute('data-color', '#ff6600') // 文件
    })
  })

  describe('导航功能测试', () => {
    it('点击有物品的分类应该导航到首页', () => {
      render(
        <BrowserRouter>
          <CategoriesPage />
        </BrowserRouter>
      )
      
      const listItems = screen.getAllByTestId('list-item')
      // 找到"全部"分类（有3件物品）
      const allCategory = listItems.find(item => item.textContent?.includes('查看全部物品'))
      
      if (allCategory) {
        fireEvent.click(allCategory)
        expect(mockNavigate).toHaveBeenCalledWith('/')
      }
    })

    it('点击没有物品的分类不应该导航', () => {
      render(
        <BrowserRouter>
          <CategoriesPage />
        </BrowserRouter>
      )
      
      const listItems = screen.getAllByTestId('list-item')
      // 找到"书籍"分类（有0件物品）
      const booksCategory = listItems.find(item => 
        item.textContent?.includes('书籍') && item.textContent?.includes('0件')
      )
      
      if (booksCategory) {
        fireEvent.click(booksCategory)
        expect(mockNavigate).not.toHaveBeenCalled()
      }
    })
  })

  describe('箭头指示测试', () => {
    it('有物品的分类应该显示箭头', () => {
      render(
        <BrowserRouter>
          <CategoriesPage />
        </BrowserRouter>
      )
      
      const listItems = screen.getAllByTestId('list-item')
      // 全部(3件)、数码(1件)、衣物(1件)、文件(1件)应该有箭头
      const itemsWithArrow = listItems.filter(item => 
        item.getAttribute('data-arrow') === 'true'
      )
      expect(itemsWithArrow.length).toBe(4)
    })

    it('没有物品的分类不应该显示箭头', () => {
      render(
        <BrowserRouter>
          <CategoriesPage />
        </BrowserRouter>
      )
      
      const listItems = screen.getAllByTestId('list-item')
      // 书籍(0件)不应该有箭头
      const booksCategory = listItems.find(item => 
        item.textContent?.includes('书籍')
      )
      
      if (booksCategory) {
        expect(booksCategory.getAttribute('data-arrow')).toBeFalsy()
      }
    })
  })

  describe('样式测试', () => {
    it('应该应用正确的CSS类', () => {
      render(
        <BrowserRouter>
          <CategoriesPage />
        </BrowserRouter>
      )
      const page = document.querySelector('.categories-page')
      expect(page).toBeInTheDocument()
    })
  })

  describe('边界情况测试', () => {
    it('页面应该正确渲染在Router中', () => {
      const { container } = render(
        <BrowserRouter>
          <CategoriesPage />
        </BrowserRouter>
      )
      expect(container.firstChild).toBeInTheDocument()
    })
  })
})
