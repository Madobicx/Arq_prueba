import Image from 'next/image';
import React from 'react';

export const NotFound: React.FC = () => (
    <div className="flex items-center justify-center min-h-screen">
        <div className='text-center'>
            <Image
                src="/images/not_found.png"
                alt="404 Not Found"
                className='max-w-full h-auto'
                width={500}
                height={500}
            />
        </div>
    </div>
);
