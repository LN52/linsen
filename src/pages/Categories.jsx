import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import './Categories.css'

function Categories() {
  const [categories, setCategories] = useState([])
  const [tags, setTags] = useState([])
  const [loading, setLoading] = useState(false)
  const [newCategoryName, setNewCategoryName] = useState('')
  const [newTagName, setNewTagName] = useState('')
  const [showCategoryForm, setShowCategoryForm] = useState(false)
  const [showTagForm, setShowTagForm] = useState(false)

  useEffect(() => {
    fetchCategories()
    fetchTags()
  }, [])

  const fetchCategories = async () => {
    try {
      const { data, error } = await supabase
        .from('categories')
        .select('*')
        .order('name')

      if (error) throw error
      setCategories(data || [])
    } catch (error) {
      console.error('Error fetching categories:', error)
      alert('加载分类失败: ' + error.message)
    }
  }

  const fetchTags = async () => {
    try {
      const { data, error } = await supabase
        .from('tags')
        .select('*')
        .order('name')

      if (error) throw error
      setTags(data || [])
    } catch (error) {
      console.error('Error fetching tags:', error)
      alert('加载标签失败: ' + error.message)
    }
  }

  const handleCreateCategory = async (e) => {
    e.preventDefault()
    
    if (!newCategoryName.trim()) {
      alert('请输入分类名称')
      return
    }

    try {
      setLoading(true)
      const { error } = await supabase
        .from('categories')
        .insert({ name: newCategoryName.trim() })

      if (error) throw error

      setNewCategoryName('')
      setShowCategoryForm(false)
      fetchCategories()
      alert('分类创建成功！')
    } catch (error) {
      console.error('Error creating category:', error)
      alert('创建失败: ' + error.message)
    } finally {
      setLoading(false)
    }
  }

  const handleCreateTag = async (e) => {
    e.preventDefault()
    
    if (!newTagName.trim()) {
      alert('请输入标签名称')
      return
    }

    try {
      setLoading(true)
      const { error } = await supabase
        .from('tags')
        .insert({ name: newTagName.trim() })

      if (error) throw error

      setNewTagName('')
      setShowTagForm(false)
      fetchTags()
      alert('标签创建成功！')
    } catch (error) {
      console.error('Error creating tag:', error)
      alert('创建失败: ' + error.message)
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteCategory = async (id) => {
    if (!confirm('确定要删除这个分类吗？删除后相关笔记的分类将变为空。')) return

    try {
      const { error } = await supabase
        .from('categories')
        .delete()
        .eq('id', id)

      if (error) throw error
      fetchCategories()
      alert('分类已删除')
    } catch (error) {
      console.error('Error deleting category:', error)
      alert('删除失败: ' + error.message)
    }
  }

  const handleDeleteTag = async (id) => {
    if (!confirm('确定要删除这个标签吗？')) return

    try {
      // 先删除关联
      await supabase.from('note_tags').delete().eq('tag_id', id)

      const { error } = await supabase
        .from('tags')
        .delete()
        .eq('id', id)

      if (error) throw error
      fetchTags()
      alert('标签已删除')
    } catch (error) {
      console.error('Error deleting tag:', error)
      alert('删除失败: ' + error.message)
    }
  }

  return (
    <div className="categories-page">
      <h1>分类与标签管理</h1>

      <div className="management-grid">
        <div className="management-card">
          <div className="card-header">
            <h2>分类管理</h2>
            <button
              onClick={() => setShowCategoryForm(!showCategoryForm)}
              className="btn-add"
            >
              {showCategoryForm ? '取消' : '+ 添加分类'}
            </button>
          </div>

          {showCategoryForm && (
            <form onSubmit={handleCreateCategory} className="add-form">
              <input
                type="text"
                value={newCategoryName}
                onChange={(e) => setNewCategoryName(e.target.value)}
                placeholder="输入分类名称"
                className="form-input"
              />
              <button type="submit" className="btn-submit" disabled={loading}>
                {loading ? '创建中...' : '创建'}
              </button>
            </form>
          )}

          <div className="items-list">
            {categories.length === 0 ? (
              <p className="empty-text">暂无分类</p>
            ) : (
              categories.map(category => (
                <div key={category.id} className="item-row">
                  <span className="item-name">{category.name}</span>
                  <button
                    onClick={() => handleDeleteCategory(category.id)}
                    className="btn-delete-small"
                  >
                    删除
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="management-card">
          <div className="card-header">
            <h2>标签管理</h2>
            <button
              onClick={() => setShowTagForm(!showTagForm)}
              className="btn-add"
            >
              {showTagForm ? '取消' : '+ 添加标签'}
            </button>
          </div>

          {showTagForm && (
            <form onSubmit={handleCreateTag} className="add-form">
              <input
                type="text"
                value={newTagName}
                onChange={(e) => setNewTagName(e.target.value)}
                placeholder="输入标签名称"
                className="form-input"
              />
              <button type="submit" className="btn-submit" disabled={loading}>
                {loading ? '创建中...' : '创建'}
              </button>
            </form>
          )}

          <div className="items-list">
            {tags.length === 0 ? (
              <p className="empty-text">暂无标签</p>
            ) : (
              tags.map(tag => (
                <div key={tag.id} className="item-row">
                  <span className="item-name tag-item">{tag.name}</span>
                  <button
                    onClick={() => handleDeleteTag(tag.id)}
                    className="btn-delete-small"
                  >
                    删除
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Categories

