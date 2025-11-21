import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { Star, Clock, Users, Play, Check, ArrowLeft, DollarSign, BookOpen } from 'lucide-react'
import { apiClient } from '../utils/api'

const CourseDetail = () => {
  const { id } = useParams()
  const [course, setCourse] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const { user } = useAuth()

  useEffect(() => {
    fetchCourse()
  }, [id])

  const fetchCourse = async () => {
    try {
      const response = await apiClient.getCourse(id)
      // Your backend returns: { success: true, data: course }
      setCourse(response.data.data)
    } catch (error) {
      console.error('Error fetching course:', error)
      setError('Failed to load course details')
    } finally {
      setLoading(false)
    }
  }

  const handlePurchase = async () => {
    if (!user) {
      alert('Please login to purchase this course')
      return
    }

    try {
      const response = await apiClient.purchaseCourse(id)
      if (response.data.success) {
        alert('Course purchased successfully!')
        // Refresh course data to show purchased status
        fetchCourse()
      }
    } catch (error) {
      console.error('Purchase error:', error)
      alert(error.response?.data?.message || 'Failed to purchase course')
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
      <div className="course-detail-page">
        <div className="container">
          <div className="loading">Loading course details...</div>
        </div>
      </div>
    )
  }

  if (error && !course) {
    return (
      <div className="course-detail-page">
        <div className="container">
          <div className="error-message">
            {error}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="course-detail-page">
      <div className="container">
        <Link to="/courses" className="back-link">
          <ArrowLeft className="back-icon" />
          Back to Courses
        </Link>

        <div className="course-detail-grid">
          <div className="course-main">
            <div className="course-header card">
              <h1 className="course-title">{course?.title}</h1>
              <p className="course-description">{course?.description}</p>
              
              <div className="course-meta-grid">
                <div className="meta-item">
                  <div className="meta-label">Instructor</div>
                  <div className="meta-value">{course?.instructorName}</div>
                </div>
                <div className="meta-item">
                  <div className="meta-label">Rating</div>
                  <div className="meta-value">
                    <Star className="star-icon" />
                    {course?.rating || '4.5'}
                  </div>
                </div>
                <div className="meta-item">
                  <div className="meta-label">Students</div>
                  <div className="meta-value">
                    <Users className="meta-icon" />
                    {(course?.studentsEnrolled || 0).toLocaleString()}
                  </div>
                </div>
                <div className="meta-item">
                  <div className="meta-label">Duration</div>
                  <div className="meta-value">
                    <Clock className="meta-icon" />
                    {course?.duration || '10 hours'}
                  </div>
                </div>
                <div className="meta-item">
                  <div className="meta-label">Level</div>
                  <div className="meta-value">{course?.level || 'All Levels'}</div>
                </div>
                <div className="meta-item">
                  <div className="meta-label">Category</div>
                  <div className="meta-value">{course?.category || 'General'}</div>
                </div>
              </div>
            </div>

            {course?.content && course.content.length > 0 && (
              <div className="course-content card">
                <h2 className="section-title">Course Content</h2>
                <div className="modules-list">
                  {course.content.map((module, index) => (
                    <div key={module._id || index} className="module-item">
                      <div className="module-header">
                        <div className="module-number">{index + 1}</div>
                        <div className="module-info">
                          <h3 className="module-title">{module.title}</h3>
                          <div className="module-meta">
                            <span>{module.duration || '1 hour'}</span>
                            <span>•</span>
                            <span>{module.lessons || 5} lessons</span>
                          </div>
                        </div>
                        <div className="module-actions">
                          <Play className="play-icon" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="course-description card">
              <h2 className="section-title">Description</h2>
              <div className="description-content">
                <p>{course?.detailedDescription || course?.description || 'No detailed description available.'}</p>
              </div>
            </div>

            <div className="course-requirements card">
              <h2 className="section-title">What You'll Learn</h2>
              <ul className="requirements-list">
                {course?.learningOutcomes?.map((outcome, index) => (
                  <li key={index} className="requirement-item">
                    <Check className="check-icon" />
                    {outcome}
                  </li>
                )) || (
                  <li className="requirement-item">
                    <Check className="check-icon" />
                    Gain valuable skills from this comprehensive course
                  </li>
                )}
              </ul>
            </div>
          </div>

          <div className="course-sidebar">
            <div className="purchase-card card">
              {course?.imageUrl && (
                <div className="course-image">
                  <img src={course.imageUrl} alt={course.title} className="sidebar-course-img" />
                </div>
              )}
              <div className="course-price">{formatPrice(course?.price)}</div>
              
              {course?.isPurchased ? (
                <button className="btn btn-primary purchase-btn" disabled>
                  Already Purchased
                </button>
              ) : (
                <button className="btn btn-primary purchase-btn" onClick={handlePurchase}>
                  Enroll Now
                </button>
              )}
              
              <div className="includes-section">
                <h3>This course includes:</h3>
                <ul className="includes-list">
                  <li className="include-item">
                    <Check className="check-icon" />
                    Lifetime access
                  </li>
                  <li className="include-item">
                    <Check className="check-icon" />
                    Certificate of completion
                  </li>
                  <li className="include-item">
                    <Check className="check-icon" />
                    Downloadable resources
                  </li>
                  <li className="include-item">
                    <Check className="check-icon" />
                    Mobile and TV access
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .course-detail-page {
          min-height: calc(100vh - 64px);
          padding: 40px 0;
          background: var(--gray-50);
        }

        .back-link {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: var(--gray-600);
          text-decoration: none;
          margin-bottom: 24px;
          font-weight: 500;
          transition: color 0.3s ease;
        }

        .back-link:hover {
          color: var(--primary-500);
        }

        .back-icon {
          width: 20px;
          height: 20px;
        }

        .course-detail-grid {
          display: grid;
          grid-template-columns: 1fr 400px;
          gap: 32px;
        }

        .course-main {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .course-sidebar {
          position: sticky;
          top: 100px;
          height: fit-content;
        }

        .course-header {
          padding: 32px;
        }

        .course-title {
          font-size: 32px;
          font-weight: 700;
          color: var(--gray-900);
          margin-bottom: 16px;
          line-height: 1.3;
        }

        .course-description {
          font-size: 18px;
          color: var(--gray-600);
          line-height: 1.6;
          margin-bottom: 24px;
        }

        .course-meta-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 16px;
        }

        .meta-item {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .meta-label {
          font-size: 14px;
          color: var(--gray-500);
          font-weight: 500;
        }

        .meta-value {
          display: flex;
          align-items: center;
          gap: 8px;
          font-weight: 600;
          color: var(--gray-700);
        }

        .star-icon {
          width: 16px;
          height: 16px;
          color: #f59e0b;
        }

        .meta-icon {
          width: 16px;
          height: 16px;
          color: var(--gray-500);
        }

        .section-title {
          font-size: 24px;
          font-weight: 600;
          color: var(--gray-900);
          margin-bottom: 20px;
        }

        .course-content {
          padding: 32px;
        }

        .modules-list {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .module-item {
          border: 1px solid var(--gray-200);
          border-radius: var(--radius);
          overflow: hidden;
        }

        .module-header {
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 20px;
          background: var(--white);
          transition: background-color 0.3s ease;
        }

        .module-header:hover {
          background: var(--gray-50);
        }

        .module-number {
          width: 32px;
          height: 32px;
          background: var(--primary-500);
          color: var(--white);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 600;
          font-size: 14px;
        }

        .module-info {
          flex: 1;
        }

        .module-title {
          font-size: 16px;
          font-weight: 600;
          color: var(--gray-900);
          margin-bottom: 4px;
        }

        .module-meta {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 14px;
          color: var(--gray-500);
        }

        .module-actions {
          display: flex;
          align-items: center;
        }

        .play-icon {
          width: 20px;
          height: 20px;
          color: var(--primary-500);
        }

        .course-description, .course-requirements {
          padding: 32px;
        }

        .description-content {
          line-height: 1.7;
          color: var(--gray-600);
        }

        .requirements-list {
          list-style: none;
          padding: 0;
        }

        .requirement-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 8px 0;
          color: var(--gray-600);
        }

        .check-icon {
          width: 20px;
          height: 20px;
          color: #10b981;
        }

        .purchase-card {
          padding: 0;
          overflow: hidden;
        }

        .course-image {
          height: 200px;
          overflow: hidden;
        }

        .sidebar-course-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .course-price {
          font-size: 36px;
          font-weight: 700;
          color: var(--gray-900);
          margin: 24px;
          text-align: center;
        }

        .purchase-btn {
          width: calc(100% - 48px);
          margin: 0 24px 24px;
          padding: 16px;
          font-size: 16px;
        }

        .purchase-btn:disabled {
          background: var(--gray-400);
          cursor: not-allowed;
        }

        .includes-section {
          padding: 0 24px 24px;
        }

        .includes-section h3 {
          font-size: 18px;
          font-weight: 600;
          color: var(--gray-900);
          margin-bottom: 16px;
        }

        .includes-list {
          list-style: none;
          padding: 0;
        }

        .include-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 8px 0;
          color: var(--gray-600);
          font-size: 14px;
        }

        .loading, .error-message {
          text-align: center;
          padding: 60px 0;
          font-size: 18px;
        }

        .error-message {
          color: #dc2626;
          background: #fef2f2;
          border: 1px solid #fecaca;
          border-radius: var(--radius);
          padding: 20px;
        }

        @media (max-width: 1024px) {
          .course-detail-grid {
            grid-template-columns: 1fr;
          }

          .course-sidebar {
            position: static;
            order: -1;
          }
        }

        @media (max-width: 768px) {
          .course-meta-grid {
            grid-template-columns: 1fr;
          }

          .course-title {
            font-size: 24px;
          }

          .module-header {
            padding: 16px;
          }
        }
      `}</style>
    </div>
  )
}

export default CourseDetail