import React from 'react'
import { useAuth } from '../context/AuthContext'
import { BookOpen, Clock, Award, User, Settings } from 'lucide-react'

const Dashboard = () => {
  const { user } = useAuth()

  const enrolledCourses = [
    {
      id: 1,
      title: 'Complete Web Development Bootcamp',
      progress: 65,
      lastAccessed: '2 days ago',
      thumbnail: '/api/placeholder/300/200'
    },
    {
      id: 2,
      title: 'JavaScript Advanced Concepts',
      progress: 30,
      lastAccessed: '1 week ago',
      thumbnail: '/api/placeholder/300/200'
    },
    {
      id: 3,
      title: 'React.js Masterclass',
      progress: 10,
      lastAccessed: '3 days ago',
      thumbnail: '/api/placeholder/300/200'
    }
  ]

  const stats = [
    {
      icon: <BookOpen />,
      label: 'Courses Enrolled',
      value: '3'
    },
    {
      icon: <Clock />,
      label: 'Learning Hours',
      value: '24'
    },
    {
      icon: <Award />,
      label: 'Certificates',
      value: '1'
    }
  ]

  return (
    <div className="dashboard-page">
      <div className="container">
        <div className="dashboard-header">
          <div className="welcome-section">
            <h1 className="welcome-title">
              Welcome back, {user?.username || 'Student'}!
            </h1>
            <p className="welcome-subtitle">
              Continue your learning journey and track your progress
            </p>
          </div>
          <div className="user-profile">
            <div className="profile-avatar">
              <User className="avatar-icon" />
            </div>
            <div className="profile-info">
              <div className="profile-name">{user?.username || 'Student'}</div>
              <div className="profile-email">{user?.email || 'student@example.com'}</div>
            </div>
          </div>
        </div>

        <div className="stats-grid">
          {stats.map((stat, index) => (
            <div key={index} className="stat-card card">
              <div className="stat-icon">
                {stat.icon}
              </div>
              <div className="stat-content">
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="dashboard-section">
          <div className="section-header">
            <h2 className="section-title">Continue Learning</h2>
            <button className="view-all-btn">
              View All
            </button>
          </div>

          <div className="courses-grid">
            {enrolledCourses.map((course) => (
              <div key={course.id} className="enrolled-course-card card">
                <div className="course-image">
                  <BookOpen className="course-placeholder-icon" />
                </div>
                <div className="course-content">
                  <h3 className="course-title">{course.title}</h3>
                  <div className="progress-section">
                    <div className="progress-header">
                      <span className="progress-label">Progress</span>
                      <span className="progress-percentage">{course.progress}%</span>
                    </div>
                    <div className="progress-bar">
                      <div 
                        className="progress-fill" 
                        style={{ width: `${course.progress}%` }}
                      ></div>
                    </div>
                  </div>
                  <div className="course-meta">
                    <Clock className="meta-icon" />
                    <span>Last accessed {course.lastAccessed}</span>
                  </div>
                  <button className="btn btn-primary continue-btn">
                    Continue
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="dashboard-section">
          <div className="section-header">
            <h2 className="section-title">Recent Activity</h2>
          </div>
          <div className="activity-list card">
            <div className="activity-item">
              <div className="activity-icon">
                <BookOpen className="icon" />
              </div>
              <div className="activity-content">
                <p className="activity-text">
                  You completed <strong>"JavaScript Functions"</strong> in Web Development Bootcamp
                </p>
                <span className="activity-time">2 hours ago</span>
              </div>
            </div>
            <div className="activity-item">
              <div className="activity-icon">
                <Award className="icon" />
              </div>
              <div className="activity-content">
                <p className="activity-text">
                  You earned a certificate for <strong>HTML & CSS Fundamentals</strong>
                </p>
                <span className="activity-time">1 day ago</span>
              </div>
            </div>
            <div className="activity-item">
              <div className="activity-icon">
                <BookOpen className="icon" />
              </div>
              <div className="activity-content">
                <p className="activity-text">
                  You started a new course: <strong>React.js Masterclass</strong>
                </p>
                <span className="activity-time">3 days ago</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .dashboard-page {
          min-height: calc(100vh - 64px);
          padding: 40px 0;
          background: var(--gray-50);
        }

        .dashboard-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 40px;
        }

        .welcome-title {
          font-size: 32px;
          font-weight: 700;
          color: var(--gray-900);
          margin-bottom: 8px;
        }

        .welcome-subtitle {
          font-size: 18px;
          color: var(--gray-600);
        }

        .user-profile {
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 20px;
          background: var(--white);
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow);
        }

        .profile-avatar {
          width: 48px;
          height: 48px;
          background: var(--primary-500);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--white);
        }

        .avatar-icon {
          width: 24px;
          height: 24px;
        }

        .profile-name {
          font-weight: 600;
          color: var(--gray-900);
        }

        .profile-email {
          font-size: 14px;
          color: var(--gray-500);
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
          margin-bottom: 40px;
        }

        .stat-card {
          padding: 24px;
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .stat-icon {
          width: 48px;
          height: 48px;
          background: var(--primary-50);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--primary-500);
        }

        .stat-icon svg {
          width: 24px;
          height: 24px;
        }

        .stat-value {
          font-size: 24px;
          font-weight: 700;
          color: var(--gray-900);
          margin-bottom: 4px;
        }

        .stat-label {
          font-size: 14px;
          color: var(--gray-500);
        }

        .dashboard-section {
          margin-bottom: 40px;
        }

        .section-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 24px;
        }

        .section-title {
          font-size: 24px;
          font-weight: 600;
          color: var(--gray-900);
        }

        .view-all-btn {
          background: none;
          border: none;
          color: var(--primary-500);
          font-weight: 500;
          cursor: pointer;
          padding: 8px 16px;
          border-radius: var(--radius);
          transition: background-color 0.3s ease;
        }

        .view-all-btn:hover {
          background: var(--primary-50);
        }

        .courses-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
          gap: 24px;
        }

        .enrolled-course-card {
          overflow: hidden;
        }

        .course-image {
          height: 120px;
          background: linear-gradient(135deg, var(--primary-500) 0%, var(--primary-700) 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--white);
        }

        .course-placeholder-icon {
          width: 48px;
          height: 48px;
        }

        .course-content {
          padding: 24px;
        }

        .course-title {
          font-size: 18px;
          font-weight: 600;
          color: var(--gray-900);
          margin-bottom: 16px;
          line-height: 1.4;
        }

        .progress-section {
          margin-bottom: 16px;
        }

        .progress-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 8px;
        }

        .progress-label {
          font-size: 14px;
          color: var(--gray-600);
        }

        .progress-percentage {
          font-size: 14px;
          font-weight: 600;
          color: var(--primary-500);
        }

        .progress-bar {
          width: 100%;
          height: 6px;
          background: var(--gray-200);
          border-radius: 3px;
          overflow: hidden;
        }

        .progress-fill {
          height: 100%;
          background: var(--primary-500);
          border-radius: 3px;
          transition: width 0.3s ease;
        }

        .course-meta {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 14px;
          color: var(--gray-500);
          margin-bottom: 16px;
        }

        .meta-icon {
          width: 16px;
          height: 16px;
        }

        .continue-btn {
          width: 100%;
          padding: 12px;
          font-size: 14px;
        }

        .activity-list {
          padding: 0;
        }

        .activity-item {
          display: flex;
          align-items: flex-start;
          gap: 16px;
          padding: 24px;
          border-bottom: 1px solid var(--gray-200);
          transition: background-color 0.3s ease;
        }

        .activity-item:last-child {
          border-bottom: none;
        }

        .activity-item:hover {
          background: var(--gray-50);
        }

        .activity-icon {
          width: 40px;
          height: 40px;
          background: var(--primary-50);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--primary-500);
          flex-shrink: 0;
        }

        .activity-icon svg {
          width: 20px;
          height: 20px;
        }

        .activity-content {
          flex: 1;
        }

        .activity-text {
          color: var(--gray-700);
          margin-bottom: 4px;
          line-height: 1.5;
        }

        .activity-time {
          font-size: 14px;
          color: var(--gray-500);
        }

        .icon {
          width: 20px;
          height: 20px;
        }

        @media (max-width: 768px) {
          .dashboard-header {
            flex-direction: column;
            gap: 24px;
            align-items: flex-start;
          }

          .stats-grid {
            grid-template-columns: 1fr;
          }

          .courses-grid {
            grid-template-columns: 1fr;
          }

          .welcome-title {
            font-size: 24px;
          }
        }
      `}</style>
    </div>
  )
}

export default Dashboard