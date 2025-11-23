import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import './NoteDetail.css'

function NoteDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [note, setNote] = useState(null)
  const [loading, setLoading] = useState(true)
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    category_id: null
  })
  const [categories, setCategories] = useState([])
  const [tags, setTags] = useState([])
  const [selectedTags, setSelectedTags] = useState([])

  useEffect(() => {
    if (id) {
      fetchNote()
      fetchCategories()
      fetchTags()
    }
  }, [id])

  const fetchNote = async () => {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('notes')
        .select(`
          *,
          categories (id, name),
          note_tags (
            tag_id,
            tags (id, name)
          )
        `)
        .eq('id', id)
        .single()

      if (error) throw error

      if (data) {
        setNote(data)
        setFormData({
          title: data.title,
          content: data.content,
          category_id: data.category_id
        })
        setSelectedTags(data.note_tags?.map(nt => nt.tag_id) || [])
      }
    } catch (error) {
      console.error('Error fetching note:', error)
      alert('加载笔记失败: ' + error.message)
    } finally {
      setLoading(false)
    }
  }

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

  const handleSave = async () => {
    try {
      // 更新笔记
      const { error: noteError } = await supabase
        .from('notes')
        .update({
          title: formData.title,
          content: formData.content,
          category_id: formData.category_id,
          updated_at: new Date().toISOString()
        })
        .eq('id', id)

      if (noteError) throw noteError

      // 更新标签关联
      // 先删除所有现有关联
      await supabase.from('note_tags').delete().eq('note_id', id)

      // 添加新的关联
      if (selectedTags.length > 0) {
        const tagInserts = selectedTags.map(tagId => ({
          note_id: id,
          tag_id: tagId
        }))

        const { error: tagError } = await supabase
          .from('note_tags')
          .insert(tagInserts)

        if (tagError) throw tagError
      }

      setIsEditing(false)
      fetchNote()
      alert('笔记已保存！')
    } catch (error) {
      console.error('Error saving note:', error)
      alert('保存失败: ' + error.message)
    }
  }

  const handleDelete = async () => {
    if (!confirm('确定要删除这条笔记吗？')) return

    try {
      // 先删除关联的标签
      await supabase.from('note_tags').delete().eq('note_id', id)

      const { error } = await supabase
        .from('notes')
        .delete()
        .eq('id', id)

      if (error) throw error
      navigate('/')
    } catch (error) {
      console.error('Error deleting note:', error)
      alert('删除失败: ' + error.message)
    }
  }

  const toggleTag = (tagId) => {
    setSelectedTags(prev =>
      prev.includes(tagId)
        ? prev.filter(id => id !== tagId)
        : [...prev, tagId]
    )
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  if (loading) {
    return <div className="loading">加载中...</div>
  }

  if (!note) {
    return <div className="error">笔记不存在</div>
  }

  return (
    <div className="note-detail">
      <div className="detail-header">
        <button onClick={() => navigate('/')} className="btn-back">
          ← 返回
        </button>
        <div className="detail-actions">
          {!isEditing ? (
            <>
              <button onClick={() => setIsEditing(true)} className="btn-edit">
                编辑
              </button>
              <button onClick={handleDelete} className="btn-delete">
                删除
              </button>
            </>
          ) : (
            <>
              <button onClick={handleSave} className="btn-save">
                保存
              </button>
              <button onClick={() => {
                setIsEditing(false)
                fetchNote()
              }} className="btn-cancel">
                取消
              </button>
            </>
          )}
        </div>
      </div>

      <div className="detail-card">
        {isEditing ? (
          <>
            <input
              type="text"
              className="detail-title-input"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="笔记标题"
            />
            <select
              className="detail-category-select"
              value={formData.category_id || ''}
              onChange={(e) => setFormData({ ...formData, category_id: e.target.value || null })}
            >
              <option value="">选择分类</option>
              {categories.map(cat => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>
            <textarea
              className="detail-content-textarea"
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              placeholder="笔记内容..."
              rows={20}
            />
            <div className="tags-section">
              <h4>标签：</h4>
              <div className="tags-list">
                {tags.map(tag => (
                  <button
                    key={tag.id}
                    className={`tag-btn ${selectedTags.includes(tag.id) ? 'selected' : ''}`}
                    onClick={() => toggleTag(tag.id)}
                  >
                    {tag.name}
                  </button>
                ))}
              </div>
            </div>
          </>
        ) : (
          <>
            <h1 className="detail-title">{note.title}</h1>
            <div className="detail-meta">
              <span className="detail-category">
                {note.categories?.name || '未分类'}
              </span>
              <span className="detail-date">
                创建时间: {formatDate(note.created_at)}
              </span>
              {note.updated_at !== note.created_at && (
                <span className="detail-date">
                  更新时间: {formatDate(note.updated_at)}
                </span>
              )}
            </div>
            {note.note_tags && note.note_tags.length > 0 && (
              <div className="detail-tags">
                {note.note_tags.map((nt, idx) => (
                  <span key={idx} className="tag">
                    {nt.tags?.name}
                  </span>
                ))}
              </div>
            )}
            <div className="detail-content">
              {note.content.split('\n').map((line, idx) => (
                <p key={idx}>{line || '\u00A0'}</p>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default NoteDetail

