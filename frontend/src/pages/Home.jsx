import React from 'react'
import { Link } from 'react-router-dom'
import { Play, Star, Users, Award, ArrowRight } from 'lucide-react'

const Home = () => {
  const features = [
    {
      icon: <Play />,
      title: 'Expert Instructors',
      description: 'Learn from industry professionals with real-world experience'
    },
    {
      icon: <Star />,
      title: 'Premium Content',
      description: 'High-quality courses with practical projects and exercises'
    },
    {
      icon: <Users />,
      title: 'Community Support',
      description: 'Join a community of learners and get help when you need it'
    },
    {
      icon: <Award />,
      title: 'Certification',
      description: 'Get certified and showcase your skills to employers'
    }
  ]

  const stats = [
    { number: '10,000+', label: 'Students Enrolled' },
    { number: '500+', label: 'Courses Available' },
    { number: '200+', label: 'Expert Instructors' },
    { number: '98%', label: 'Satisfaction Rate' }
  ]

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">
              Learn Without
              <span className="hero-highlight"> Limits</span>
            </h1>
            <p className="hero-description">
              Discover your potential with our premium online courses. 
              Learn from industry experts and advance your career today.
            </p>
            <div className="hero-actions">
              <Link to="/courses" className="btn btn-primary hero-btn">
                Explore Courses
                <ArrowRight className="icon" />
              </Link>
              <Link to="/signup" className="btn btn-secondary">
                Start Learning Free
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-card">
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Why Choose EduLearn?</h2>
            <p className="section-description">
              We provide the best learning experience with cutting-edge technology 
              and expert-led courses.
            </p>
          </div>
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card card">
                <div className="feature-icon">
                  {feature.icon}
                </div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2 className="cta-title">Ready to Start Learning?</h2>
            <p className="cta-description">
              Join thousands of students who have transformed their careers with our courses.
            </p>
            <Link to="/signup" className="btn btn-primary cta-btn">
              Get Started Today
            </Link>
          </div>
        </div>
      </section>

      <style jsx>{`
        .home {
          min-height: 100vh;
        }

        .hero {
          background: linear-gradient(135deg, var(--primary-500) 0%, var(--primary-700) 100%);
          color: var(--white);
          padding: 120px 0 80px;
          text-align: center;
        }

        .hero-content {
          max-width: 800px;
          margin: 0 auto;
        }

        .hero-title {
          font-size: 48px;
          font-weight: 700;
          line-height: 1.2;
          margin-bottom: 24px;
        }

        .hero-highlight {
          color: var(--primary-100);
        }

        .hero-description {
          font-size: 20px;
          margin-bottom: 40px;
          opacity: 0.9;
          line-height: 1.6;
        }

        .hero-actions {
          display: flex;
          gap: 16px;
          justify-content: center;
          flex-wrap: wrap;
        }

        .hero-btn {
          font-size: 16px;
          padding: 16px 32px;
        }

        .stats-section {
          padding: 80px 0;
          background: var(--white);
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 32px;
        }

        .stat-card {
          text-align: center;
          padding: 32px;
        }

        .stat-number {
          font-size: 48px;
          font-weight: 700;
          color: var(--primary-500);
          margin-bottom: 8px;
        }

        .stat-label {
          font-size: 16px;
          color: var(--gray-600);
          font-weight: 500;
        }

        .features-section {
          padding: 80px 0;
          background: var(--gray-50);
        }

        .section-header {
          text-align: center;
          max-width: 600px;
          margin: 0 auto 60px;
        }

        .section-title {
          font-size: 36px;
          font-weight: 700;
          color: var(--gray-900);
          margin-bottom: 16px;
        }

        .section-description {
          font-size: 18px;
          color: var(--gray-600);
          line-height: 1.6;
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 32px;
        }

        .feature-card {
          padding: 40px 32px;
          text-align: center;
        }

        .feature-icon {
          width: 64px;
          height: 64px;
          margin: 0 auto 24px;
          background: var(--primary-50);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--primary-500);
        }

        .feature-icon svg {
          width: 32px;
          height: 32px;
        }

        .feature-title {
          font-size: 20px;
          font-weight: 600;
          color: var(--gray-900);
          margin-bottom: 16px;
        }

        .feature-description {
          color: var(--gray-600);
          line-height: 1.6;
        }

        .cta-section {
          padding: 80px 0;
          background: linear-gradient(135deg, var(--gray-900) 0%, var(--gray-800) 100%);
          color: var(--white);
          text-align: center;
        }

        .cta-content {
          max-width: 600px;
          margin: 0 auto;
        }

        .cta-title {
          font-size: 36px;
          font-weight: 700;
          margin-bottom: 16px;
        }

        .cta-description {
          font-size: 18px;
          margin-bottom: 32px;
          opacity: 0.9;
          line-height: 1.6;
        }

        .cta-btn {
          font-size: 16px;
          padding: 16px 40px;
        }

        .icon {
          width: 20px;
          height: 20px;
        }

        @media (max-width: 768px) {
          .hero-title {
            font-size: 36px;
          }

          .hero-description {
            font-size: 18px;
          }

          .stats-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .features-grid {
            grid-template-columns: 1fr;
          }

          .hero-actions {
            flex-direction: column;
            align-items: center;
          }

          .hero-btn {
            width: 100%;
            max-width: 300px;
          }
        }

        @media (max-width: 480px) {
          .stats-grid {
            grid-template-columns: 1fr;
          }

          .hero {
            padding: 100px 0 60px;
          }

          .hero-title {
            font-size: 28px;
          }
        }
      `}</style>
    </div>
  )
}

export default Home