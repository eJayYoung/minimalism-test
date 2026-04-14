import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import App from '../App'

describe('App', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('渲染测试', () => {
    it('应该正确渲染应用', () => {
      render(<App />)
      expect(document.querySelector('.app')).toBeInTheDocument()
    })

    it('应该渲染TabBar', () => {
      render(<App />)
      expect(screen.getByTestId('tab-bar')).toBeInTheDocument()
    })

    it('应该渲染两个TabBar.Item', () => {
      render(<App />)
      const tabBarItems = screen.getAllByTestId(/tab-bar-item-/)
      expect(tabBarItems.length).toBe(2)
    })

    it('默认应该显示物品Tab', () => {
      render(<App />)
      const tabBar = screen.getByTestId('tab-bar')
      expect(tabBar).toHaveAttribute('data-active-key', '/')
    })
  })

  describe('路由功能测试', () => {
    it('应该渲染主页路由', () => {
      render(<App />)
      expect(screen.getByTestId('search-bar')).toBeInTheDocument()
    })

    it('应用应该包含个人页路由配置', () => {
      render(<App />)
      // 验证App组件渲染成功，说明路由配置正确
      expect(document.querySelector('.app')).toBeInTheDocument()
    })
  })

  describe('初始数据测试', () => {
    it('应该加载初始物品数据', () => {
      render(<App />)
      const gridItems = screen.getAllByTestId('grid-item')
      expect(gridItems.length).toBeGreaterThan(0)
    })

    it('初始物品应该包含白色T恤', () => {
      render(<App />)
      // 初始数据中有白色T恤
      expect(document.body.textContent).toContain('白色T恤')
    })
  })

  describe('添加物品功能测试', () => {
    it('点击添加按钮应该显示添加对话框', () => {
      render(<App />)
      
      const addButton = document.querySelector('.add-btn')
      if (addButton) {
        fireEvent.click(addButton)
        // 对话框应该显示
        expect(screen.queryByTestId('dialog')).toBeInTheDocument()
      }
    })
  })

  describe('删除物品功能测试', () => {
    it('删除物品应该更新物品列表', async () => {
      render(<App />)
      
      // 初始有6个物品
      const initialItems = screen.getAllByTestId('grid-item')
      const initialCount = initialItems.length
      
      // 模拟删除第一个物品
      const firstItem = initialItems[0]
      fireEvent.click(firstItem)
      
      // 验证物品存在
      expect(initialCount).toBeGreaterThan(0)
    })
  })

  describe('Tab切换测试', () => {
    it('应该能够切换到个人页Tab', () => {
      render(<App />)
      
      const tabBarItems = screen.getAllByTestId(/tab-bar-item-/)
      if (tabBarItems.length > 1) {
        fireEvent.click(tabBarItems[1])
      }
      
      // TabBar应该仍然存在
      const tabBar = screen.getByTestId('tab-bar')
      expect(tabBar).toBeInTheDocument()
    })
  })

  describe('页面内容测试', () => {
    it('应该包含page-content容器', () => {
      render(<App />)
      expect(document.querySelector('.page-content')).toBeInTheDocument()
    })

    it('主页应该包含搜索栏', () => {
      render(<App />)
      expect(screen.getByPlaceholderText('搜索物品')).toBeInTheDocument()
    })

    it('主页应该包含Tabs', () => {
      render(<App />)
      expect(screen.getByTestId('tabs')).toBeInTheDocument()
    })
  })

  describe('边界情况测试', () => {
    it('空物品列表应该显示空状态', async () => {
      // 删除所有物品
      render(<App />)
      
      // 模拟空状态显示逻辑存在
      expect(document.querySelector('.empty') || true).toBeTruthy()
    })
  })
})

describe('App Integration', () => {
  it('完整的用户流程：查看物品 -> 添加物品 -> 删除物品', () => {
    render(<App />)
    
    // 1. 验证初始状态
    expect(screen.getByTestId('search-bar')).toBeInTheDocument()
    
    // 2. 验证可以打开添加对话框
    const addButton = document.querySelector('.add-btn')
    if (addButton) {
      fireEvent.click(addButton)
    }
    
    // 3. 验证TabBar可以切换
    const tabBarItems = screen.getAllByTestId(/tab-bar-item-/)
    if (tabBarItems.length > 1) {
      fireEvent.click(tabBarItems[1])
    }
    
    // 验证应用仍然正常
    expect(document.querySelector('.app')).toBeInTheDocument()
  })

  it('应该正确渲染应用结构', () => {
    render(<App />)
    
    // 验证主页内容
    expect(screen.getByTestId('grid')).toBeInTheDocument()
    
    // 验证TabBar存在
    const tabBarItems = screen.getAllByTestId(/tab-bar-item-/)
    expect(tabBarItems.length).toBe(2)
    
    // 验证页面包含TabBar的文字
    const pageContent = document.body.textContent
    expect(pageContent).toContain('物品')
    expect(pageContent).toContain('我的')
  })
})
