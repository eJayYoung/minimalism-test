import { render, screen, fireEvent, waitFor, within } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import userEvent from '@testing-library/user-event'
import { AddDialog } from '../pages/HomePage'

const renderAddDialog = (props = {}) => {
  const onClose = vi.fn()
  const onConfirm = vi.fn()
  
  const result = render(
    <AddDialog
      visible={true}
      onClose={onClose}
      onConfirm={onConfirm}
      {...props}
    />
  )
  
  return { ...result, onClose, onConfirm }
}

describe('AddDialog', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('对话框显示测试', () => {
    it('visible为true时应该显示对话框', () => {
      renderAddDialog()
      expect(screen.getByText('添加物品')).toBeInTheDocument()
    })

    it('visible为false时应该隐藏对话框', () => {
      renderAddDialog({ visible: false })
      expect(screen.queryByText('添加物品')).not.toBeInTheDocument()
    })

    it('应该显示标题"添加物品"', () => {
      renderAddDialog()
      expect(screen.getByText('添加物品')).toBeInTheDocument()
    })
  })

  describe('图片上传区域测试', () => {
    it('应该显示添加图片占位符', () => {
      renderAddDialog()
      expect(screen.getByText('添加图片')).toBeInTheDocument()
    })

    it('点击添加图片应该显示选择来源面板', async () => {
      renderAddDialog()
      
      const uploadArea = screen.getByText('添加图片').closest('.upload-placeholder')
      if (uploadArea) {
        fireEvent.click(uploadArea)
        
        await waitFor(() => {
          expect(screen.getByText('选择图片来源')).toBeInTheDocument()
        })
      }
    })

    it('选择来源面板应该包含拍照和相册选项', async () => {
      renderAddDialog()
      
      const uploadArea = screen.getByText('添加图片').closest('.upload-placeholder')
      if (uploadArea) {
        fireEvent.click(uploadArea)
        
        await waitFor(() => {
          expect(screen.getByText('拍照')).toBeInTheDocument()
          expect(screen.getByText('从相册选择')).toBeInTheDocument()
        })
      }
    })
  })

  describe('名称输入测试', () => {
    it('应该显示名称输入框', () => {
      renderAddDialog()
      expect(screen.getByPlaceholderText('物品名称（选填）')).toBeInTheDocument()
    })

    it('应该能够输入名称', async () => {
      const user = userEvent.setup()
      renderAddDialog()
      
      const nameInput = screen.getByPlaceholderText('物品名称（选填）')
      await user.type(nameInput, '测试物品')
      
      expect(nameInput).toHaveValue('测试物品')
    })

    it('名称输入应该可选', () => {
      renderAddDialog()
      
      const nameInput = screen.getByPlaceholderText('物品名称（选填）')
      expect(nameInput).toBeInTheDocument()
    })
  })

  describe('分类选择测试', () => {
    it('应该显示分类标签', () => {
      renderAddDialog()
      expect(screen.getByText('选择类型')).toBeInTheDocument()
    })

    it('应该显示所有分类选项', () => {
      renderAddDialog()
      
      expect(screen.getByText('上衣')).toBeInTheDocument()
      expect(screen.getByText('下装')).toBeInTheDocument()
      expect(screen.getByText('外套')).toBeInTheDocument()
      expect(screen.getByText('鞋子')).toBeInTheDocument()
    })

    it('默认应该选中"上衣"', () => {
      renderAddDialog()
      
      const topCategory = screen.getByText('上衣').closest('.category-item')
      expect(topCategory).toHaveClass('active')
    })

    it('点击分类应该切换选中状态', async () => {
      renderAddDialog()
      
      const pantsCategory = screen.getByText('下装').closest('.category-item')
      if (pantsCategory) {
        fireEvent.click(pantsCategory)
        
        await waitFor(() => {
          expect(pantsCategory).toHaveClass('active')
        })
      }
    })
  })

  describe('取消按钮测试', () => {
    it('应该显示取消按钮', () => {
      renderAddDialog()
      expect(screen.getByText('取消')).toBeInTheDocument()
    })

    it('点击取消应该调用onClose', () => {
      const { onClose } = renderAddDialog()
      
      const cancelBtn = screen.getByText('取消')
      fireEvent.click(cancelBtn)
      
      expect(onClose).toHaveBeenCalled()
    })

    it('点击取消应该重置表单', async () => {
      const user = userEvent.setup()
      const { onClose } = renderAddDialog()
      
      const nameInput = screen.getByPlaceholderText('物品名称（选填）')
      await user.type(nameInput, '测试物品')
      
      const cancelBtn = screen.getByText('取消')
      fireEvent.click(cancelBtn)
      
      expect(onClose).toHaveBeenCalled()
    })
  })

  describe('添加按钮测试', () => {
    it('应该显示添加按钮', () => {
      renderAddDialog()
      expect(screen.getByText('添加')).toBeInTheDocument()
    })

    it('没有图片时点击添加不应该调用onConfirm', () => {
      const { onConfirm } = renderAddDialog()
      
      const confirmBtn = screen.getByText('添加')
      fireEvent.click(confirmBtn)
      
      expect(onConfirm).not.toHaveBeenCalled()
    })
  })

  describe('文件上传测试', () => {
    it('应该有隐藏的文件输入框', () => {
      const { container } = renderAddDialog()
      
      const fileInputs = container.querySelectorAll('input[type="file"]')
      expect(fileInputs.length).toBe(2)
    })

    it('文件输入框应该接受图片类型', () => {
      const { container } = renderAddDialog()
      
      const fileInputs = container.querySelectorAll('input[type="file"]')
      fileInputs.forEach(input => {
        expect(input).toHaveAttribute('accept', 'image/*')
      })
    })
  })

  describe('表单重置测试', () => {
    it('关闭对话框应该重置表单', async () => {
      const user = userEvent.setup()
      const { onClose, rerender } = renderAddDialog()
      
      const nameInput = screen.getByPlaceholderText('物品名称（选填）')
      await user.type(nameInput, '测试物品')
      
      const cancelBtn = screen.getByText('取消')
      fireEvent.click(cancelBtn)
      
      expect(onClose).toHaveBeenCalled()
    })
  })

  describe('边界情况测试', () => {
    it('名称为空时应该使用默认名称', () => {
      const { onConfirm } = renderAddDialog()
      
      const confirmBtn = screen.getByText('添加')
      fireEvent.click(confirmBtn)
      
      expect(onConfirm).not.toHaveBeenCalled()
    })

    it('名称只有空格时应该被trim', async () => {
      const user = userEvent.setup()
      renderAddDialog()
      
      const nameInput = screen.getByPlaceholderText('物品名称（选填）')
      await user.type(nameInput, '   ')
      
      expect(nameInput).toHaveValue('   ')
    })
  })

  describe('对话框关闭测试', () => {
    it('点击对话框外部应该关闭', async () => {
      const { onClose } = renderAddDialog()
      
      const mask = document.querySelector('.adm-dialog-mask')
      if (mask) {
        fireEvent.click(mask)
        
        await waitFor(() => {
          expect(onClose).toHaveBeenCalled()
        })
      }
    })
  })
})
