import { Button } from '@/components/ui/button';
import React from 'react';
import { useNavigate } from 'react-router-dom';

const NotAuthorizedPage: React.FC = () => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate('/dashboard');
  };

  return (
    <main className="flex items-center justify-center px-6 py-32 lg:py-40 lg:px-8">
      <div className="text-center">
        <p className="text-7xl font-semibold text-primary">404</p>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-gray-900 sm:text-5xl">
          Access Denied
        </h1>
        <p className="mt-6 text-base leading-7 text-secondary">
          Sorry, we couldn’t find the page you’re looking for.
        </p>
        <div className="mt-10 flex items-center justify-center gap-x-6">
          <Button
            className="px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-primary/80"
            onClick={handleClick}
          >
            Go back home
          </Button>
        </div>
      </div>
    </main>
  );
};

export default NotAuthorizedPage;
