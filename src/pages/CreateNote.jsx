import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import './CreateNote.css'

function CreateNote() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    category_id: null
  })
  const [categories, setCategories] = useState([])
  const [tags, setTags] = useState([])
  const [selectedTags, setSelectedTags] = useState([])
  const [loading, setLoading] = useState(false)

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
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!formData.title.trim()) {
      alert('请输入笔记标题')
      return
    }

    if (!formData.content.trim()) {
      alert('请输入笔记内容')
      return
    }

    try {
      setLoading(true)

      // 创建笔记
      const { data: noteData, error: noteError } = await supabase
        .from('notes')
        .insert({
          title: formData.title,
          content: formData.content,
          category_id: formData.category_id || null
        })
        .select()
        .single()

      if (noteError) throw noteError

      // 添加标签关联
      if (selectedTags.length > 0) {
        const tagInserts = selectedTags.map(tagId => ({
          note_id: noteData.id,
          tag_id: tagId
        }))

        const { error: tagError } = await supabase
          .from('note_tags')
          .insert(tagInserts)

        if (tagError) throw tagError
      }

      alert('笔记创建成功！')
      navigate(`/note/${noteData.id}`)
    } catch (error) {
      console.error('Error creating note:', error)
      alert('创建失败: ' + error.message)
    } finally {
      setLoading(false)
    }
  }

  const toggleTag = (tagId) => {
    setSelectedTags(prev =>
      prev.includes(tagId)
        ? prev.filter(id => id !== tagId)
        : [...prev, tagId]
    )
  }

  return (
    <div className="create-note">
      <div className="create-header">
        <h1>创建新笔记</h1>
        <button onClick={() => navigate('/')} className="btn-back">
          返回
        </button>
      </div>

      <form onSubmit={handleSubmit} className="create-form">
        <div className="form-group">
          <label htmlFor="title">标题 *</label>
          <input
            type="text"
            id="title"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            placeholder="输入笔记标题"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="category">分类</label>
          <select
            id="category"
            value={formData.category_id || ''}
            onChange={(e) => setFormData({ ...formData, category_id: e.target.value || null })}
          >
            <option value="">选择分类（可选）</option>
            {categories.map(cat => (
              <option key={cat.id} value={cat.id}>{cat.name}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="content">内容 *</label>
          <textarea
            id="content"
            value={formData.content}
            onChange={(e) => setFormData({ ...formData, content: e.target.value })}
            placeholder="输入笔记内容..."
            rows={20}
            required
          />
        </div>

        <div className="form-group">
          <label>标签</label>
          <div className="tags-list">
            {tags.length === 0 ? (
              <p className="no-tags">暂无标签，请在分类管理页面创建标签</p>
            ) : (
              tags.map(tag => (
                <button
                  key={tag.id}
                  type="button"
                  className={`tag-btn ${selectedTags.includes(tag.id) ? 'selected' : ''}`}
                  onClick={() => toggleTag(tag.id)}
                >
                  {tag.name}
                </button>
              ))
            )}
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn-submit" disabled={loading}>
            {loading ? '创建中...' : '创建笔记'}
          </button>
          <button
            type="button"
            onClick={() => navigate('/')}
            className="btn-cancel"
          >
            取消
          </button>
        </div>
      </form>
    </div>
  )
}

export default CreateNote

