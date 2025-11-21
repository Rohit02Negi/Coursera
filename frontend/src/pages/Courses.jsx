import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Search, Star, Clock, Users, BookOpen, DollarSign } from 'lucide-react'
import { apiClient } from '../utils/api'

const Courses = () => {
  const [courses, setCourses] = useState([])
  const [filteredCourses, setFilteredCourses] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchCourses()
  }, [])

  useEffect(() => {
    const filtered = courses.filter(course =>
      course.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.instructorName?.toLowerCase().includes(searchTerm.toLowerCase())
    )
    setFilteredCourses(filtered)
  }, [searchTerm, courses])

  const fetchCourses = async () => {
    try {
      const response = await apiClient.getPublishedCourses()
      // Your backend returns: { success: true, data: courses }
      const coursesData = response.data.data || []
      setCourses(coursesData)
      setFilteredCourses(coursesData)
    } catch (error) {
      console.error('Error fetching courses:', error)
      setError('Failed to load courses')
    } finally {
      setLoading(false)
    }
  }

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR'
    }).format(price || 0)
  }

  if (loading) {
    return (
      <div className="courses-page">
        <div className="container">
          <div className="loading">Loading courses...</div>
        </div>
      </div>
    )
  }

  return (
    <div className="courses-page">
      <div className="container">
        <div className="courses-header">
          <h1 className="courses-title">Explore Our Courses</h1>
          <p className="courses-subtitle">
            Discover a wide range of courses to advance your skills and career
          </p>
        </div>

        <div className="search-section">
          <div className="search-container">
            <Search className="search-icon" />
            <input
              type="text"
              placeholder="Search courses, instructors, or topics..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
        </div>

        {error && (
          <div className="error-banner">
            {error}
          </div>
        )}

        <div className="courses-grid">
          {filteredCourses.map((course) => (
            <div key={course._id || course.id} className="course-card card">
              <div className="course-image">
                {course.imageUrl ? (
                  <img src={course.imageUrl} alt={course.title} className="course-img" />
                ) : (
                  <BookOpen className="course-placeholder-icon" />
                )}
              </div>
              <div className="course-content">
                <h3 className="course-title">{course.title}</h3>
                <p className="course-description">
                  {course.description || 'No description available'}
                </p>
                <p className="course-instructor">
                  By {course.instructorName || 'Unknown Instructor'}
                </p>
                
                <div className="course-meta">
                  <div className="meta-item">
                    <Star className="meta-icon" />
                    <span>{course.rating || '4.5'}</span>
                  </div>
                  <div className="meta-item">
                    <Users className="meta-icon" />
                    <span>{(course.studentsEnrolled || 0).toLocaleString()}</span>
                  </div>
                  <div className="meta-item">
                    <Clock className="meta-icon" />
                    <span>{course.duration || '10 hours'}</span>
                  </div>
                </div>

                <div className="course-footer">
                  <div className="course-price">
                    {course.price ? formatPrice(course.price) : 'Free'}
                  </div>
                  <Link to={`/course/${course._id || course.id}`} className="btn btn-primary course-btn">
                    View Course
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredCourses.length === 0 && !loading && (
          <div className="no-courses">
            <BookOpen className="no-courses-icon" />
            <h3>No courses found</h3>
            <p>Try adjusting your search terms</p>
          </div>
        )}
      </div>

      <style jsx>{`
        .courses-page {
          min-height: calc(100vh - 64px);
          padding: 40px 0;
          background: var(--gray-50);
        }

        .courses-header {
          text-align: center;
          margin-bottom: 40px;
        }

        .courses-title {
          font-size: 36px;
          font-weight: 700;
          color: var(--gray-900);
          margin-bottom: 16px;
        }

        .courses-subtitle {
          font-size: 18px;
          color: var(--gray-600);
          max-width: 600px;
          margin: 0 auto;
        }

        .search-section {
          margin-bottom: 40px;
        }

        .search-container {
          position: relative;
          max-width: 500px;
          margin: 0 auto;
        }

        .search-icon {
          position: absolute;
          left: 16px;
          top: 50%;
          transform: translateY(-50%);
          width: 20px;
          height: 20px;
          color: var(--gray-400);
        }

        .search-input {
          width: 100%;
          padding: 16px 16px 16px 48px;
          border: 1px solid var(--gray-300);
          border-radius: var(--radius);
          font-size: 16px;
          transition: all 0.3s ease;
        }

        .search-input:focus {
          outline: none;
          border-color: var(--primary-500);
          box-shadow: 0 0 0 3px rgba(14, 165, 233, 0.1);
        }

        .error-banner {
          background: #fef2f2;
          border: 1px solid #fecaca;
          color: #dc2626;
          padding: 16px;
          border-radius: var(--radius);
          margin-bottom: 24px;
          text-align: center;
        }

        .courses-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
          gap: 24px;
        }

        .course-card {
          overflow: hidden;
          transition: transform 0.3s ease;
        }

        .course-card:hover {
          transform: translateY(-4px);
        }

        .course-image {
          height: 160px;
          background: linear-gradient(135deg, var(--primary-500) 0%, var(--primary-700) 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--white);
          overflow: hidden;
        }

        .course-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .course-placeholder-icon {
          width: 64px;
          height: 64px;
        }

        .course-content {
          padding: 24px;
        }

        .course-title {
          font-size: 18px;
          font-weight: 600;
          color: var(--gray-900);
          margin-bottom: 8px;
          line-height: 1.4;
        }

        .course-description {
          color: var(--gray-600);
          font-size: 14px;
          margin-bottom: 12px;
          line-height: 1.5;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .course-instructor {
          color: var(--gray-500);
          font-size: 14px;
          margin-bottom: 16px;
        }

        .course-meta {
          display: flex;
          gap: 16px;
          margin-bottom: 20px;
          padding-bottom: 20px;
          border-bottom: 1px solid var(--gray-200);
        }

        .meta-item {
          display: flex;
          align-items: center;
          gap: 4px;
          color: var(--gray-600);
          font-size: 14px;
        }

        .meta-icon {
          width: 16px;
          height: 16px;
        }

        .course-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .course-price {
          font-size: 20px;
          font-weight: 700;
          color: var(--gray-900);
        }

        .course-btn {
          padding: 8px 16px;
          font-size: 14px;
        }

        .loading {
          text-align: center;
          padding: 60px 0;
          font-size: 18px;
          color: var(--gray-600);
        }

        .no-courses {
          text-align: center;
          padding: 60px 0;
          color: var(--gray-600);
        }

        .no-courses-icon {
          width: 64px;
          height: 64px;
          margin: 0 auto 16px;
          color: var(--gray-400);
        }

        .no-courses h3 {
          font-size: 20px;
          margin-bottom: 8px;
          color: var(--gray-700);
        }

        @media (max-width: 768px) {
          .courses-grid {
            grid-template-columns: 1fr;
          }

          .courses-title {
            font-size: 28px;
          }

          .course-footer {
            flex-direction: column;
            gap: 16px;
            align-items: stretch;
          }

          .course-price {
            text-align: center;
          }
        }
      `}</style>
    </div>
  )
}

export default Courses