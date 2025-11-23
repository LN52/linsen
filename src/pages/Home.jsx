import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import './Home.css'

function Home() {
  const [notes, setNotes] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [categories, setCategories] = useState([])

  useEffect(() => {
    fetchNotes()
    fetchCategories()
  }, [selectedCategory])

  const fetchNotes = async () => {
    try {
      setLoading(true)
      let query = supabase
        .from('notes')
        .select(`
          *,
          categories (name),
          note_tags (
            tags (name)
          )
        `)
        .order('created_at', { ascending: false })

      if (selectedCategory !== 'all') {
        query = query.eq('category_id', selectedCategory)
      }

      const { data, error } = await query

      if (error) throw error
      setNotes(data || [])
    } catch (error) {
      console.error('Error fetching notes:', error)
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

  const deleteNote = async (id) => {
    if (!confirm('确定要删除这条笔记吗？')) return

    try {
      // 先删除关联的标签
      await supabase.from('note_tags').delete().eq('note_id', id)
      
      const { error } = await supabase
        .from('notes')
        .delete()
        .eq('id', id)

      if (error) throw error
      fetchNotes()
    } catch (error) {
      console.error('Error deleting note:', error)
      alert('删除失败: ' + error.message)
    }
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  if (loading) {
    return <div className="loading">加载中...</div>
  }

  return (
    <div className="home">
      <div className="home-header">
        <h1>我的笔记</h1>
        <Link to="/create" className="btn-primary">
          + 新建笔记
        </Link>
      </div>

      <div className="filter-section">
        <button
          className={`filter-btn ${selectedCategory === 'all' ? 'active' : ''}`}
          onClick={() => setSelectedCategory('all')}
        >
          全部 ({notes.length})
        </button>
        {categories.map(category => (
          <button
            key={category.id}
            className={`filter-btn ${selectedCategory === category.id ? 'active' : ''}`}
            onClick={() => setSelectedCategory(category.id)}
          >
            {category.name} ({notes.filter(n => n.category_id === category.id).length})
          </button>
        ))}
      </div>

      {notes.length === 0 ? (
        <div className="empty-state">
          <p className="empty-text">暂无笔记</p>
          <Link to="/create" className="btn-primary">
            创建第一条笔记
          </Link>
        </div>
      ) : (
        <div className="notes-grid">
          {notes.map(note => (
            <div key={note.id} className="note-card">
              <div className="note-header">
                <h3 className="note-title">{note.title}</h3>
                <div className="note-actions">
                  <Link to={`/note/${note.id}`} className="btn-edit">编辑</Link>
                  <button
                    className="btn-delete"
                    onClick={() => deleteNote(note.id)}
                  >
                    删除
                  </button>
                </div>
              </div>
              <p className="note-content-preview">
                {note.content.substring(0, 150)}
                {note.content.length > 150 ? '...' : ''}
              </p>
              <div className="note-meta">
                <span className="note-category">
                  {note.categories?.name || '未分类'}
                </span>
                <span className="note-date">{formatDate(note.created_at)}</span>
              </div>
              {note.note_tags && note.note_tags.length > 0 && (
                <div className="note-tags">
                  {note.note_tags.map((nt, idx) => (
                    <span key={idx} className="tag">
                      {nt.tags?.name}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Home

