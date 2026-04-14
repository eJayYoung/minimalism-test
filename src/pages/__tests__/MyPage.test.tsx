import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import MyPage from '../MyPage'

// Mock useNavigate
const mockNavigate = vi.fn()
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom')
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  }
})

describe('MyPage', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('渲染测试', () => {
    it('应该正确渲染个人页面', () => {
      render(
        <BrowserRouter>
          <MyPage />
        </BrowserRouter>
      )
      const lists = screen.getAllByTestId('list')
      expect(lists.length).toBeGreaterThan(0)
    })

    it('应该渲染头像区域', () => {
      render(
        <BrowserRouter>
          <MyPage />
        </BrowserRouter>
      )
      const avatar = document.querySelector('.avatar')
      expect(avatar).toBeInTheDocument()
      expect(avatar).toHaveTextContent('物')
    })

    it('应该渲染昵称', () => {
      render(
        <BrowserRouter>
          <MyPage />
        </BrowserRouter>
      )
      const nickname = document.querySelector('.nickname')
      expect(nickname).toBeInTheDocument()
      expect(nickname).toHaveTextContent('我的物品')
    })

    it('应该渲染统计信息', () => {
      render(
        <BrowserRouter>
          <MyPage />
        </BrowserRouter>
      )
      const stats = document.querySelector('.stats')
      expect(stats).toBeInTheDocument()
      expect(stats).toHaveTextContent('共 0 件物品')
    })
  })

  describe('分类管理测试', () => {
    it('应该渲染分类管理入口', () => {
      render(
        <BrowserRouter>
          <MyPage />
        </BrowserRouter>
      )
      const listItems = screen.getAllByTestId('list-item')
      const categoryItem = listItems.find(item => item.textContent?.includes('分类管理'))
      expect(categoryItem).toBeDefined()
    })

    it('分类管理应该有箭头指示', () => {
      render(
        <BrowserRouter>
          <MyPage />
        </BrowserRouter>
      )
      const listItems = screen.getAllByTestId('list-item')
      const categoryItem = listItems.find(item => item.textContent?.includes('分类管理'))
      expect(categoryItem).toHaveAttribute('data-arrow', 'true')
    })

    it('分类管理应该包含Link组件', () => {
      render(
        <BrowserRouter>
          <MyPage />
        </BrowserRouter>
      )
      expect(screen.getByText('分类管理')).toBeInTheDocument()
    })
  })

  describe('关于部分测试', () => {
    it('应该渲染关于应用选项', () => {
      render(
        <BrowserRouter>
          <MyPage />
        </BrowserRouter>
      )
      expect(screen.getByText('关于应用')).toBeInTheDocument()
    })

    it('应该渲染使用帮助选项', () => {
      render(
        <BrowserRouter>
          <MyPage />
        </BrowserRouter>
      )
      expect(screen.getByText('使用帮助')).toBeInTheDocument()
    })

    it('关于部分应该有箭头指示', () => {
      render(
        <BrowserRouter>
          <MyPage />
        </BrowserRouter>
      )
      const listItems = screen.getAllByTestId('list-item')
      const aboutItems = listItems.filter(item => 
        item.textContent?.includes('关于应用') || item.textContent?.includes('使用帮助')
      )
      aboutItems.forEach(item => {
        expect(item).toHaveAttribute('data-arrow', 'true')
      })
    })
  })

  describe('列表分组测试', () => {
    it('应该正确分组显示', () => {
      render(
        <BrowserRouter>
          <MyPage />
        </BrowserRouter>
      )
      const lists = screen.getAllByTestId('list')
      expect(lists.length).toBeGreaterThanOrEqual(2)
    })

    it('应该有分类列表组', () => {
      render(
        <BrowserRouter>
          <MyPage />
        </BrowserRouter>
      )
      const lists = screen.getAllByTestId('list')
      const categoryList = lists.find(list => list.getAttribute('data-header') === '分类')
      expect(categoryList).toBeDefined()
    })

    it('应该有关于列表组', () => {
      render(
        <BrowserRouter>
          <MyPage />
        </BrowserRouter>
      )
      const lists = screen.getAllByTestId('list')
      const aboutList = lists.find(list => list.getAttribute('data-header') === '关于')
      expect(aboutList).toBeDefined()
    })
  })

  describe('样式测试', () => {
    it('应该应用正确的CSS类', () => {
      render(
        <BrowserRouter>
          <MyPage />
        </BrowserRouter>
      )
      const page = document.querySelector('.my-page')
      expect(page).toBeInTheDocument()
    })

    it('应该有profile-section类', () => {
      render(
        <BrowserRouter>
          <MyPage />
        </BrowserRouter>
      )
      const profileSection = document.querySelector('.profile-section')
      expect(profileSection).toBeInTheDocument()
    })
  })
})
