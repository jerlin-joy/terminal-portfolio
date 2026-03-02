'use client';

import dynamic from 'next/dynamic';
import StatusBar from '../components/StatusBar';

const Terminal = dynamic(() => import('../components/Terminal'), {
    ssr: false,
    loading: () => (
        <div className='terminal-wrapper'>
            <div className='terminal-loading'>
                <span className='loading-text'>Initializing terminal...</span>
            </div>
        </div>
    )
});

export default function Home() {
    return (
        <div className='app-container'>
            <StatusBar />
            <Terminal />
        </div>
    );
}
