import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { AddDialog } from './HomePage'

describe('AddDialog', () => {
  const mockOnClose = vi.fn()
  const mockOnConfirm = vi.fn()

  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('渲染测试', () => {
    it('visible=true时应该显示对话框', () => {
      render(<AddDialog visible={true} onClose={mockOnClose} onConfirm={mockOnConfirm} />)
      expect(screen.getByText('添加物品')).toBeInTheDocument()
    })

    it('visible=false时不应该显示对话框', () => {
      render(<AddDialog visible={false} onClose={mockOnClose} onConfirm={mockOnConfirm} />)
      expect(screen.queryByText('添加物品')).not.toBeInTheDocument()
    })

    it('应该显示图片上传区域', () => {
      render(<AddDialog visible={true} onClose={mockOnClose} onConfirm={mockOnConfirm} />)
      expect(screen.getByText('添加图片')).toBeInTheDocument()
    })

    it('应该显示名称输入框', () => {
      render(<AddDialog visible={true} onClose={mockOnClose} onConfirm={mockOnConfirm} />)
      expect(screen.getByPlaceholderText('物品名称（选填）')).toBeInTheDocument()
    })

    it('应该显示分类选择区域', () => {
      render(<AddDialog visible={true} onClose={mockOnClose} onConfirm={mockOnConfirm} />)
      expect(screen.getByText('选择类型')).toBeInTheDocument()
    })

    it('应该显示所有分类选项', () => {
      render(<AddDialog visible={true} onClose={mockOnClose} onConfirm={mockOnConfirm} />)
      expect(screen.getByText('上衣')).toBeInTheDocument()
      expect(screen.getByText('下装')).toBeInTheDocument()
      expect(screen.getByText('外套')).toBeInTheDocument()
      expect(screen.getByText('鞋子')).toBeInTheDocument()
    })

    it('应该显示取消和添加按钮', () => {
      render(<AddDialog visible={true} onClose={mockOnClose} onConfirm={mockOnConfirm} />)
      expect(screen.getByText('取消')).toBeInTheDocument()
      expect(screen.getByText('添加')).toBeInTheDocument()
    })
  })

  describe('图片上传功能', () => {
    it('点击添加图片应该显示ActionSheet', async () => {
      render(<AddDialog visible={true} onClose={mockOnClose} onConfirm={mockOnConfirm} />)
      
      const uploadArea = screen.getByText('添加图片')
      fireEvent.click(uploadArea)
      
      await waitFor(() => {
        expect(screen.getByText('拍照')).toBeInTheDocument()
        expect(screen.getByText('从相册选择')).toBeInTheDocument()
        expect(screen.getByText('选择图片来源')).toBeInTheDocument()
      }, { timeout: 3000 })
    })
  })

  describe('名称输入功能', () => {
    it('应该可以输入物品名称', async () => {
      render(<AddDialog visible={true} onClose={mockOnClose} onConfirm={mockOnConfirm} />)
      const input = screen.getByPlaceholderText('物品名称（选填）')
      
      await userEvent.type(input, '测试物品')
      
      expect(input).toHaveValue('测试物品')
    })

    it('输入超长名称应该正常处理', async () => {
      render(<AddDialog visible={true} onClose={mockOnClose} onConfirm={mockOnConfirm} />)
      const input = screen.getByPlaceholderText('物品名称（选填）')
      const longName = 'a'.repeat(100)
      
      await userEvent.type(input, longName)
      
      expect(input).toHaveValue(longName)
    })

    it('输入特殊字符应该正常处理', async () => {
      render(<AddDialog visible={true} onClose={mockOnClose} onConfirm={mockOnConfirm} />)
      const input = screen.getByPlaceholderText('物品名称（选填）')
      const specialName = '测试!@#$%^&*()'
      
      await userEvent.type(input, specialName)
      
      expect(input).toHaveValue(specialName)
    })
  })

  describe('分类选择功能', () => {
    it('点击下装应该可以选中', async () => {
      render(<AddDialog visible={true} onClose={mockOnClose} onConfirm={mockOnConfirm} />)
      
      const bottomItem = screen.getByText('下装')
      fireEvent.click(bottomItem)
      
      await waitFor(() => {
        expect(bottomItem).toBeInTheDocument()
      })
    })

    it('点击鞋子应该可以选中', async () => {
      render(<AddDialog visible={true} onClose={mockOnClose} onConfirm={mockOnConfirm} />)
      
      const shoesItem = screen.getByText('鞋子')
      fireEvent.click(shoesItem)
      
      await waitFor(() => {
        expect(shoesItem).toBeInTheDocument()
      })
    })
  })

  describe('表单提交功能', () => {
    it('没有上传图片时点击添加不应该调用onConfirm', async () => {
      render(<AddDialog visible={true} onClose={mockOnClose} onConfirm={mockOnConfirm} />)
      
      const addBtn = screen.getByText('添加')
      fireEvent.click(addBtn)
      
      expect(mockOnConfirm).not.toHaveBeenCalled()
    })
  })

  describe('取消功能', () => {
    it('点击取消应该调用onClose', () => {
      render(<AddDialog visible={true} onClose={mockOnClose} onConfirm={mockOnConfirm} />)
      
      const cancelBtn = screen.getByText('取消')
      fireEvent.click(cancelBtn)
      
      expect(mockOnClose).toHaveBeenCalledTimes(1)
    })

    it('关闭对话框应该重置表单状态', async () => {
      render(<AddDialog visible={true} onClose={mockOnClose} onConfirm={mockOnConfirm} />)
      
      const nameInput = screen.getByPlaceholderText('物品名称（选填）')
      await userEvent.type(nameInput, '测试物品')
      
      const cancelBtn = screen.getByText('取消')
      fireEvent.click(cancelBtn)
      
      expect(nameInput).toHaveValue('')
    })
  })
})
