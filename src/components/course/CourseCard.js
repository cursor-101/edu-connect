import React from 'react';
import { Link } from 'react-router-dom';
import Card from '../common/Card';
import Button from '../common/Button';
import './CourseCard.css';

const CourseCard = ({ course }) => {
  return (
    <Card className="course-card">
      <img src={course.thumbnailUrl} alt={`${course.title} thumbnail`} className="course-card-img" />
      <div className="course-card-body">
        <h4 className="course-card-title">{course.title}</h4>
        {/* DUMMY: Instructor name is hardcoded in the mock data */}
        <p className="course-card-instructor">{course.instructorName}</p>
        <p className="course-card-description">{course.description}</p>
        <Link to={`/courses/${course.id}`}>
          <Button variant="primary">View Course</Button>
        </Link>
      </div>
    </Card>
  );
};

export default CourseCard;
