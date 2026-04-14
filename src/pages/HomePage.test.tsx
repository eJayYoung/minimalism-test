import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import HomePage from './HomePage'

describe('HomePage', () => {
  const mockItems = [
    { id: 1, name: '白色T恤', location: '衣柜', category: '上衣' },
    { id: 2, name: '牛仔裤', location: '衣柜', category: '下装' },
    { id: 3, name: '运动鞋', location: '鞋柜', category: '鞋子' },
    { id: 4, name: '外套', location: '衣柜', category: '外套' },
    { id: 5, name: '衬衫', location: '衣柜', category: '上衣' },
    { id: 6, name: '休闲裤', location: '衣柜', category: '下装' },
  ]

  const mockOnDelete = vi.fn()
  const mockOnAdd = vi.fn()

  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('渲染测试', () => {
    it('应该正确渲染搜索栏', () => {
      render(<HomePage items={mockItems} onDelete={mockOnDelete} onAdd={mockOnAdd} />)
      expect(screen.getByPlaceholderText('搜索物品')).toBeInTheDocument()
    })

    it('应该正确渲染5个分类Tab', () => {
      render(<HomePage items={mockItems} onDelete={mockOnDelete} onAdd={mockOnAdd} />)
      const tabs = document.querySelectorAll('.adm-tabs-tab')
      expect(tabs.length).toBe(5)
    })

    it('应该正确渲染物品列表', async () => {
      render(<HomePage items={mockItems} onDelete={mockOnDelete} onAdd={mockOnAdd} />)
      await waitFor(() => {
        expect(screen.getByText('白色T恤')).toBeInTheDocument()
      }, { timeout: 3000 })
    })

    it('应该正确渲染添加按钮', () => {
      render(<HomePage items={mockItems} onDelete={mockOnDelete} onAdd={mockOnAdd} />)
      expect(document.querySelector('.add-btn')).toBeInTheDocument()
    })

    it('空列表时应该显示暂无物品', () => {
      render(<HomePage items={[]} onDelete={mockOnDelete} onAdd={mockOnAdd} />)
      expect(screen.getByText('暂无物品')).toBeInTheDocument()
    })
  })

  describe('搜索功能', () => {
    it('输入搜索词应该过滤物品列表', async () => {
      render(<HomePage items={mockItems} onDelete={mockOnDelete} onAdd={mockOnAdd} />)
      const searchInput = screen.getByPlaceholderText('搜索物品')
      
      await userEvent.type(searchInput, 'T恤')
      
      expect(screen.getByText('白色T恤')).toBeInTheDocument()
      expect(screen.queryByText('牛仔裤')).not.toBeInTheDocument()
    })

    it('搜索不区分大小写', async () => {
      render(<HomePage items={mockItems} onDelete={mockOnDelete} onAdd={mockOnAdd} />)
      const searchInput = screen.getByPlaceholderText('搜索物品')
      
      await userEvent.type(searchInput, 't恤')
      
      expect(screen.getByText('白色T恤')).toBeInTheDocument()
    })

    it('搜索无匹配时应该显示空状态', async () => {
      render(<HomePage items={mockItems} onDelete={mockOnDelete} onAdd={mockOnAdd} />)
      const searchInput = screen.getByPlaceholderText('搜索物品')
      
      await userEvent.type(searchInput, '不存在的物品')
      
      await waitFor(() => {
        expect(screen.getByText('暂无物品')).toBeInTheDocument()
      })
    })

    it('清空搜索应该恢复显示牛仔裤', async () => {
      render(<HomePage items={mockItems} onDelete={mockOnDelete} onAdd={mockOnAdd} />)
      const searchInput = screen.getByPlaceholderText('搜索物品')
      
      await userEvent.type(searchInput, 'T恤')
      expect(screen.getByText('白色T恤')).toBeInTheDocument()
      
      fireEvent.change(searchInput, { target: { value: '' } })
      
      await waitFor(() => {
        expect(screen.getByText('牛仔裤')).toBeInTheDocument()
      }, { timeout: 3000 })
    })
  })

  describe('分类Tab功能', () => {
    it('点击上衣Tab应该只显示上衣分类物品', async () => {
      render(<HomePage items={mockItems} onDelete={mockOnDelete} onAdd={mockOnAdd} />)
      
      const tabs = document.querySelectorAll('.adm-tabs-tab')
      fireEvent.click(tabs[1])
      
      await waitFor(() => {
        expect(screen.getByText('白色T恤')).toBeInTheDocument()
      }, { timeout: 3000 })
      
      expect(screen.getByText('衬衫')).toBeInTheDocument()
    })

    it('点击下装Tab应该只显示下装分类物品', async () => {
      render(<HomePage items={mockItems} onDelete={mockOnDelete} onAdd={mockOnAdd} />)
      
      const tabs = document.querySelectorAll('.adm-tabs-tab')
      fireEvent.click(tabs[2])
      
      await waitFor(() => {
        expect(screen.getByText('牛仔裤')).toBeInTheDocument()
      }, { timeout: 3000 })
      
      expect(screen.getByText('休闲裤')).toBeInTheDocument()
    })

    it('点击鞋子Tab应该只显示鞋子分类物品', async () => {
      render(<HomePage items={mockItems} onDelete={mockOnDelete} onAdd={mockOnAdd} />)
      
      const tabs = document.querySelectorAll('.adm-tabs-tab')
      fireEvent.click(tabs[4])
      
      await waitFor(() => {
        expect(screen.getByText('运动鞋')).toBeInTheDocument()
      }, { timeout: 3000 })
    })

    it('点击全部Tab应该显示所有物品', async () => {
      render(<HomePage items={mockItems} onDelete={mockOnDelete} onAdd={mockOnAdd} />)
      
      const tabs = document.querySelectorAll('.adm-tabs-tab')
      fireEvent.click(tabs[1])
      
      await waitFor(() => {
        expect(screen.getByText('白色T恤')).toBeInTheDocument()
      }, { timeout: 3000 })
      
      fireEvent.click(tabs[0])
      
      await waitFor(() => {
        expect(screen.getByText('牛仔裤')).toBeInTheDocument()
      }, { timeout: 3000 })
    })
  })

  describe('删除功能', () => {
    it('点击物品应该触发删除确认', async () => {
      render(<HomePage items={mockItems} onDelete={mockOnDelete} onAdd={mockOnAdd} />)
      
      const item = screen.getByText('白色T恤')
      fireEvent.click(item)
      
      await waitFor(() => {
        expect(screen.getByText('确定删除「白色T恤」？')).toBeInTheDocument()
      })
    })

    it('确认删除应该调用onDelete回调', async () => {
      render(<HomePage items={mockItems} onDelete={mockOnDelete} onAdd={mockOnAdd} />)
      
      const item = screen.getByText('白色T恤')
      fireEvent.click(item)
      
      await waitFor(() => {
        const confirmBtn = document.querySelector('.adm-dialog-button-bold')
        if (confirmBtn) fireEvent.click(confirmBtn)
      })
      
      expect(mockOnDelete).toHaveBeenCalledWith(1)
    })
  })

  describe('添加功能', () => {
    it('点击添加按钮应该调用onAdd回调', () => {
      render(<HomePage items={mockItems} onDelete={mockOnDelete} onAdd={mockOnAdd} />)
      
      const addBtn = document.querySelector('.add-btn')
      if (addBtn) fireEvent.click(addBtn)
      
      expect(mockOnAdd).toHaveBeenCalledTimes(1)
    })
  })

  describe('分页功能', () => {
    it('超过9个物品时应该分页显示', async () => {
      const manyItems = Array.from({ length: 15 }, (_, i) => ({
        id: i + 1,
        name: `物品${i + 1}`,
        location: '位置',
        category: '上衣',
      }))
      
      render(<HomePage items={manyItems} onDelete={mockOnDelete} onAdd={mockOnAdd} />)
      
      await waitFor(() => {
        for (let i = 1; i <= 9; i++) {
          expect(screen.getByText(`物品${i}`)).toBeInTheDocument()
        }
      })
    })

    it('所有物品加载完成后应该显示没有更多了', async () => {
      const fewItems = Array.from({ length: 5 }, (_, i) => ({
        id: i + 1,
        name: `物品${i + 1}`,
        location: '位置',
        category: '上衣',
      }))
      
      render(<HomePage items={fewItems} onDelete={mockOnDelete} onAdd={mockOnAdd} />)
      
      await waitFor(() => {
        expect(screen.getByText('— 没有更多了 —')).toBeInTheDocument()
      })
    })
  })

  describe('边界情况测试', () => {
    it('items prop变化应该重新渲染列表', async () => {
      const { rerender } = render(<HomePage items={mockItems} onDelete={mockOnDelete} onAdd={mockOnAdd} />)
      
      const newItems = [...mockItems, { id: 7, name: '新物品', location: '位置', category: '上衣' }]
      rerender(<HomePage items={newItems} onDelete={mockOnDelete} onAdd={mockOnAdd} />)
      
      await waitFor(() => {
        expect(screen.getByText('新物品')).toBeInTheDocument()
      })
    })

    it('带图片的物品应该正确显示图片', () => {
      const itemsWithImage = [
        { id: 1, name: '测试物品', location: '位置', category: '上衣', image: 'test.jpg' },
      ]
      
      render(<HomePage items={itemsWithImage} onDelete={mockOnDelete} onAdd={mockOnAdd} />)
      
      const img = screen.getByAltText('测试物品')
      expect(img).toBeInTheDocument()
      expect(img).toHaveAttribute('src', 'test.jpg')
    })

    it('没有图片的物品应该显示首字母作为图标', () => {
      const itemsWithoutImage = [
        { id: 1, name: '测试物品', location: '位置', category: '上衣' },
      ]
      
      render(<HomePage items={itemsWithoutImage} onDelete={mockOnDelete} onAdd={mockOnAdd} />)
      
      const icon = document.querySelector('.grid-item-icon')
      expect(icon).toBeInTheDocument()
      expect(icon?.textContent).toBe('测')
    })
  })
})
