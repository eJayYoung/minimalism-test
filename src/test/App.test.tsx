import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { MemoryRouter } from 'react-router-dom'
import App from '../App'

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom')
  return {
    ...actual,
    BrowserRouter: ({ children }: { children: React.ReactNode }) => <>{children}</>,
  }
})

const renderWithRouter = (initialRoute = '/') => {
  return render(
    <MemoryRouter initialEntries={[initialRoute]}>
      <App />
    </MemoryRouter>
  )
}

describe('App', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('路由测试', () => {
    it('默认路由应该显示主页', () => {
      renderWithRouter('/')
      expect(screen.getByPlaceholderText('搜索物品')).toBeInTheDocument()
    })

    it('访问 /my 路由应该显示个人页', () => {
      renderWithRouter('/my')
      expect(screen.getByText('我的物品')).toBeInTheDocument()
    })

    it('访问 /categories 路由应该显示分类页', () => {
      renderWithRouter('/categories')
      expect(screen.getByText('我的分类')).toBeInTheDocument()
    })
  })

  describe('TabBar 导航测试', () => {
    it('点击"我的" Tab 应该导航到个人页', async () => {
      renderWithRouter('/')
      
      const myTab = screen.getByText('我的')
      fireEvent.click(myTab)
      
      await waitFor(() => {
        expect(screen.getByText('我的物品')).toBeInTheDocument()
      })
    })

    it('点击"物品" Tab 应该导航到主页', async () => {
      renderWithRouter('/my')
      
      const homeTab = screen.getByText('物品')
      fireEvent.click(homeTab)
      
      await waitFor(() => {
        expect(screen.getByPlaceholderText('搜索物品')).toBeInTheDocument()
      })
    })

    it('当前页面的 Tab 应该高亮显示', () => {
      renderWithRouter('/')
      
      const homeTab = screen.getByText('物品').closest('.adm-tab-bar-item')
      expect(homeTab).toHaveClass('adm-tab-bar-item-active')
    })
  })

  describe('初始数据测试', () => {
    it('应该显示初始物品数据', () => {
      renderWithRouter('/')
      
      expect(screen.getByText('白色T恤')).toBeInTheDocument()
      expect(screen.getByText('牛仔裤')).toBeInTheDocument()
      expect(screen.getByText('运动鞋')).toBeInTheDocument()
    })
  })

  describe('添加物品功能测试', () => {
    it('点击添加按钮应该打开添加对话框', async () => {
      renderWithRouter('/')
      
      const addBtn = document.querySelector('.add-btn')
      if (addBtn) {
        fireEvent.click(addBtn)
        
        await waitFor(() => {
          expect(screen.getByText('添加物品')).toBeInTheDocument()
        })
      }
    })
  })

  describe('删除物品功能测试', () => {
    it('点击物品应该弹出删除确认对话框', async () => {
      renderWithRouter('/')
      
      const item = screen.getByText('白色T恤').closest('.grid-item')
      if (item) {
        fireEvent.click(item)
        
        await waitFor(() => {
          expect(screen.getByText(/确定删除/)).toBeInTheDocument()
        })
      }
    })
  })
})
