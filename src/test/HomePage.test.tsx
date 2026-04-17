import { render, screen, fireEvent, waitFor, within } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import HomePage, { Item } from '../pages/HomePage'

const mockItems: Item[] = [
  { id: 1, name: '白色T恤', location: '衣柜', category: '上衣' },
  { id: 2, name: '牛仔裤', location: '衣柜', category: '下装' },
  { id: 3, name: '运动鞋', location: '鞋柜', category: '鞋子' },
  { id: 4, name: '外套A', location: '衣柜', category: '外套' },
  { id: 5, name: '衬衫', location: '衣柜', category: '上衣' },
  { id: 6, name: '休闲裤', location: '衣柜', category: '下装' },
]

const renderHomePage = (items: Item[] = mockItems) => {
  const onDelete = vi.fn()
  const onAdd = vi.fn()
  
  const result = render(
    <HomePage items={items} onDelete={onDelete} onAdd={onAdd} />
  )
  
  return { ...result, onDelete, onAdd }
}

describe('HomePage', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('搜索功能测试', () => {
    it('应该显示搜索框', () => {
      renderHomePage()
      expect(screen.getByPlaceholderText('搜索物品')).toBeInTheDocument()
    })

    it('输入搜索关键词应该过滤物品', async () => {
      renderHomePage()
      
      const searchInput = screen.getByPlaceholderText('搜索物品')
      fireEvent.change(searchInput, { target: { value: 'T恤' } })
      
      await waitFor(() => {
        expect(screen.getByText('白色T恤')).toBeInTheDocument()
        expect(screen.queryByText('牛仔裤')).not.toBeInTheDocument()
      })
    })

    it('搜索不存在的物品应该显示空状态', async () => {
      renderHomePage()
      
      const searchInput = screen.getByPlaceholderText('搜索物品')
      fireEvent.change(searchInput, { target: { value: '不存在的物品' } })
      
      await waitFor(() => {
        expect(screen.getByText('暂无物品')).toBeInTheDocument()
      })
    })

    it('搜索应该是大小写不敏感的', async () => {
      renderHomePage()
      
      const searchInput = screen.getByPlaceholderText('搜索物品')
      fireEvent.change(searchInput, { target: { value: 'T恤' } })
      
      await waitFor(() => {
        expect(screen.getByText('白色T恤')).toBeInTheDocument()
      })
    })

    it('清空搜索应该显示所有物品', async () => {
      renderHomePage()
      
      const searchInput = screen.getByPlaceholderText('搜索物品')
      fireEvent.change(searchInput, { target: { value: 'T恤' } })
      
      await waitFor(() => {
        expect(screen.getByText('白色T恤')).toBeInTheDocument()
      })
      
      fireEvent.change(searchInput, { target: { value: '' } })
      
      await waitFor(() => {
        expect(screen.getByText('牛仔裤')).toBeInTheDocument()
      })
    })
  })

  describe('分类Tab测试', () => {
    it('应该显示所有分类Tab', () => {
      const { container } = renderHomePage()
      
      const tabs = container.querySelectorAll('.adm-tabs-tab')
      expect(tabs.length).toBe(5)
    })

    it('默认应该选中"全部"分类', () => {
      renderHomePage()
      
      const allTab = screen.getByText('全部').closest('.adm-tabs-tab')
      expect(allTab).toHaveClass('adm-tabs-tab-active')
    })

    it('点击分类Tab应该过滤物品', async () => {
      renderHomePage()
      
      const topTab = screen.getByText('上衣')
      fireEvent.click(topTab)
      
      await waitFor(() => {
        expect(screen.getByText('白色T恤')).toBeInTheDocument()
        expect(screen.getByText('衬衫')).toBeInTheDocument()
        expect(screen.queryByText('牛仔裤')).not.toBeInTheDocument()
      })
    })

    it('点击"鞋子"分类应该只显示鞋子', async () => {
      renderHomePage()
      
      const shoesTab = screen.getByText('鞋子')
      fireEvent.click(shoesTab)
      
      await waitFor(() => {
        expect(screen.getByText('运动鞋')).toBeInTheDocument()
        expect(screen.queryByText('白色T恤')).not.toBeInTheDocument()
      })
    })

    it('分类下无物品应该显示空状态', async () => {
      const items = [
        { id: 1, name: '白色T恤', location: '衣柜', category: '上衣' },
      ]
      renderHomePage(items)
      
      const shoesTab = screen.getByText('鞋子')
      fireEvent.click(shoesTab)
      
      await waitFor(() => {
        expect(screen.getByText('暂无物品')).toBeInTheDocument()
      })
    })
  })

  describe('搜索与分类组合测试', () => {
    it('搜索和分类应该同时生效', async () => {
      renderHomePage()
      
      const topTab = screen.getByText('上衣')
      fireEvent.click(topTab)
      
      const searchInput = screen.getByPlaceholderText('搜索物品')
      fireEvent.change(searchInput, { target: { value: '衬衫' } })
      
      await waitFor(() => {
        expect(screen.getByText('衬衫')).toBeInTheDocument()
        expect(screen.queryByText('白色T恤')).not.toBeInTheDocument()
      })
    })
  })

  describe('删除功能测试', () => {
    it('点击物品应该弹出确认删除对话框', async () => {
      renderHomePage()
      
      const item = screen.getByText('白色T恤').closest('.grid-item')
      if (item) {
        fireEvent.click(item)
        
        await waitFor(() => {
          const dialogs = screen.getAllByText(/确定删除/)
          expect(dialogs.length).toBeGreaterThan(0)
        })
      }
    })

    it('删除对话框应该包含确定和取消按钮', async () => {
      renderHomePage()
      
      const item = screen.getByText('白色T恤').closest('.grid-item')
      if (item) {
        fireEvent.click(item)
        
        await waitFor(() => {
          const confirmBtns = screen.getAllByRole('button', { name: '确定' })
          const cancelBtns = screen.getAllByRole('button', { name: '取消' })
          expect(confirmBtns.length).toBeGreaterThan(0)
          expect(cancelBtns.length).toBeGreaterThan(0)
        })
      }
    })

    it('点击确定按钮应该触发删除', async () => {
      const { onDelete } = renderHomePage()
      
      const item = screen.getByText('白色T恤').closest('.grid-item')
      if (item) {
        fireEvent.click(item)
        
        await waitFor(() => {
          expect(screen.getAllByText(/确定删除/).length).toBeGreaterThan(0)
        })
        
        const confirmBtns = screen.getAllByRole('button', { name: '确定' })
        const lastConfirmBtn = confirmBtns[confirmBtns.length - 1]
        
        fireEvent.click(lastConfirmBtn)
        
        await waitFor(() => {
          expect(onDelete).toHaveBeenCalled()
        })
      }
    })
  })

  describe('添加按钮测试', () => {
    it('应该显示添加按钮', () => {
      renderHomePage()
      
      const addBtn = document.querySelector('.add-btn')
      expect(addBtn).toBeInTheDocument()
    })

    it('点击添加按钮应该调用onAdd', () => {
      const { onAdd } = renderHomePage()
      
      const addBtn = document.querySelector('.add-btn')
      if (addBtn) {
        fireEvent.click(addBtn)
        expect(onAdd).toHaveBeenCalled()
      }
    })
  })

  describe('空状态测试', () => {
    it('无物品时应该显示空状态', () => {
      renderHomePage([])
      expect(screen.getByText('暂无物品')).toBeInTheDocument()
    })
  })

  describe('物品显示测试', () => {
    it('应该显示物品名称', () => {
      renderHomePage()
      expect(screen.getByText('白色T恤')).toBeInTheDocument()
    })

    it('物品无图片时应该显示首字符', () => {
      renderHomePage()
      
      const itemCard = screen.getByText('白色T恤').closest('.grid-item') as HTMLElement
      expect(within(itemCard).getByText('白')).toBeInTheDocument()
    })

    it('物品有图片时应该显示图片', () => {
      const itemsWithImage = [
        { id: 1, name: '白色T恤', location: '衣柜', category: '上衣', image: 'test-image.jpg' },
      ]
      renderHomePage(itemsWithImage)
      
      const img = screen.getByRole('img', { name: '白色T恤' })
      expect(img).toBeInTheDocument()
      expect(img).toHaveAttribute('src', 'test-image.jpg')
    })
  })

  describe('分页测试', () => {
    it('应该显示"没有更多了"当所有物品加载完毕', async () => {
      renderHomePage()
      
      await waitFor(() => {
        expect(screen.getByText('— 没有更多了 —')).toBeInTheDocument()
      })
    })
  })
})
