'use client';

export default function StatusBar() {
    return (
        <div className='status-bar'>
            <div className='status-bar-inner'>
                <span className='status-item status-healthy'>
                    <span className='status-dot' />
                    System: Healthy
                </span>
                <span className='status-item'>Region: ap-south-1</span>
                <span className='status-item'>Mode: Distributed</span>
            </div>
        </div>
    );
}
