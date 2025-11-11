import React from 'react';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import Input from '../components/common/Input';
// import Spinner from '../components/common/Spinner';
import LoginForm from '../components/auth/LoginForm';
import RegisterForm from '../components/auth/RegisterForm';
import CourseList from '../components/course/CourseList';
import PostList from '../components/community/PostList';
import QuizView from '../components/quiz/QuizView';

const DebugPage = () => {
  return (
    <div style={{ padding: '2rem' }}>
      <h1>Component Debug Page</h1>

      <section style={{ marginBottom: '2rem' }}>
        <h2>Buttons</h2>
        <Button variant="primary">Primary Button</Button>
        <Button variant="secondary" style={{ marginLeft: '1rem' }}>Secondary Button</Button>
        <Button disabled style={{ marginLeft: '1rem' }}>Disabled Button</Button>
      </section>

      <section style={{ marginBottom: '2rem' }}>
        <h2>Card</h2>
        <Card>
          This is a card component. It can contain any children.
        </Card>
      </section>

      <section style={{ marginBottom: '2rem' }}>
        <h2>Inputs</h2>
        <Input label="Text Input" placeholder="Enter text here..." />
        <Input label="Password Input" type="password" placeholder="Enter password..." />
      </section>

      <section style={{ marginBottom: '2rem' }}>
        <h2>Spinner</h2>
        <p>The spinner is an overlay. To test it, you would typically trigger a loading state.</p>
        {/* Example of a button that could trigger a spinner */}
        <Button onClick={() => alert('Imagine a spinner appears now for 2 seconds!')}>Show Spinner (conceptual)</Button>
      </section>

      <hr style={{ margin: '2rem 0' }}/>

      <section style={{ display: 'flex', gap: '2rem' }}>
        <div>
          <h2>Login Form</h2>
          <LoginForm />
        </div>
        <div>
          <h2>Register Form</h2>
          <RegisterForm />
        </div>
      </section>

      <hr style={{ margin: '2rem 0' }}/>

      <section style={{ marginBottom: '2rem' }}>
        <h2>Course List</h2>
        <CourseList />
      </section>

      <hr style={{ margin: '2rem 0' }}/>

      <section style={{ marginBottom: '2rem' }}>
        <h2>Community Post List</h2>
        <PostList />
      </section>

      <hr style={{ margin: '2rem 0' }}/>

      <section style={{ marginBottom: '2rem' }}>
        <h2>Quiz View</h2>
        <QuizView />
      </section>

    </div>
  );
};

export default DebugPage;