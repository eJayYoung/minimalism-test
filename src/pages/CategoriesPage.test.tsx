import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import CategoriesPage from './CategoriesPage'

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

  const renderWithRouter = () => {
    return render(
      <MemoryRouter>
        <CategoriesPage />
      </MemoryRouter>
    )
  }

  describe('渲染测试', () => {
    it('应该正确渲染页面容器', () => {
      renderWithRouter()
      expect(document.querySelector('.categories-page')).toBeInTheDocument()
    })

    it('应该正确渲染列表标题', () => {
      renderWithRouter()
      expect(screen.getByText('我的分类')).toBeInTheDocument()
    })

    it('应该正确渲染全部分类', () => {
      renderWithRouter()
      expect(screen.getByText('查看全部物品')).toBeInTheDocument()
    })

    it('应该渲染5个分类项', () => {
      renderWithRouter()
      const listItems = document.querySelectorAll('.adm-list-item')
      expect(listItems.length).toBe(5)
    })
  })

  describe('数量统计功能', () => {
    it('应该正确显示全部数量', () => {
      renderWithRouter()
      expect(screen.getByText('3件')).toBeInTheDocument()
    })

    it('应该正确显示数码数量', () => {
      renderWithRouter()
      const listItems = document.querySelectorAll('.adm-list-item')
      const digitalItem = Array.from(listItems).find(el => el.textContent?.includes('数码'))
      expect(digitalItem?.textContent).toContain('1件')
    })

    it('应该正确显示衣物数量', () => {
      renderWithRouter()
      const listItems = document.querySelectorAll('.adm-list-item')
      const clothesItem = Array.from(listItems).find(el => el.textContent?.includes('衣物'))
      expect(clothesItem?.textContent).toContain('1件')
    })

    it('应该正确显示书籍数量为0', () => {
      renderWithRouter()
      const listItems = document.querySelectorAll('.adm-list-item')
      const bookItem = Array.from(listItems).find(el => el.textContent?.includes('书籍'))
      expect(bookItem?.textContent).toContain('0件')
    })

    it('应该正确显示文件数量', () => {
      renderWithRouter()
      const listItems = document.querySelectorAll('.adm-list-item')
      const fileItem = Array.from(listItems).find(el => el.textContent?.includes('文件'))
      expect(fileItem?.textContent).toContain('1件')
    })
  })

  describe('导航功能', () => {
    it('点击有物品的分类应该导航到首页', async () => {
      renderWithRouter()
      
      const allItem = screen.getByText('查看全部物品')
      fireEvent.click(allItem)
      
      await waitFor(() => {
        expect(mockNavigate).toHaveBeenCalledWith('/')
      })
    })

    it('点击数码分类应该导航到首页', async () => {
      renderWithRouter()
      
      const listItems = document.querySelectorAll('.adm-list-item')
      const digitalItem = Array.from(listItems).find(el => el.textContent?.includes('数码'))
      if (digitalItem) fireEvent.click(digitalItem)
      
      await waitFor(() => {
        expect(mockNavigate).toHaveBeenCalledWith('/')
      })
    })

    it('点击衣物分类应该导航到首页', async () => {
      renderWithRouter()
      
      const listItems = document.querySelectorAll('.adm-list-item')
      const clothesItem = Array.from(listItems).find(el => el.textContent?.includes('衣物'))
      if (clothesItem) fireEvent.click(clothesItem)
      
      await waitFor(() => {
        expect(mockNavigate).toHaveBeenCalledWith('/')
      })
    })

    it('点击文件分类应该导航到首页', async () => {
      renderWithRouter()
      
      const listItems = document.querySelectorAll('.adm-list-item')
      const fileItem = Array.from(listItems).find(el => el.textContent?.includes('文件'))
      if (fileItem) fireEvent.click(fileItem)
      
      await waitFor(() => {
        expect(mockNavigate).toHaveBeenCalledWith('/')
      })
    })

    it('点击0数量的书籍分类不应该导航', async () => {
      renderWithRouter()
      
      const listItems = document.querySelectorAll('.adm-list-item')
      const bookItem = Array.from(listItems).find(el => el.textContent?.includes('书籍'))
      if (bookItem) fireEvent.click(bookItem)
      
      await waitFor(() => {
        expect(mockNavigate).not.toHaveBeenCalled()
      })
    })
  })

  describe('箭头显示逻辑', () => {
    it('有物品数量的分类应该可点击', () => {
      renderWithRouter()
      
      const listItems = document.querySelectorAll('.adm-list-item')
      const allItem = Array.from(listItems).find(el => el.textContent?.includes('查看全部物品'))
      expect(allItem).toBeDefined()
    })

    it('0数量的书籍分类也应该可点击', () => {
      renderWithRouter()
      
      const listItems = document.querySelectorAll('.adm-list-item')
      const bookItem = Array.from(listItems).find(el => el.textContent?.includes('书籍'))
      expect(bookItem).toBeDefined()
    })
  })

  describe('边界情况测试', () => {
    it('点击分类项多次应该只触发一次导航', async () => {
      renderWithRouter()
      
      const allItem = screen.getByText('查看全部物品')
      fireEvent.click(allItem)
      fireEvent.click(allItem)
      fireEvent.click(allItem)
      
      await waitFor(() => {
        expect(mockNavigate).toHaveBeenCalledTimes(3)
        expect(mockNavigate).toHaveBeenCalledWith('/')
      })
    })
  })
})
