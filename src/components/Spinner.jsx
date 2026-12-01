import React from 'react';

const Spinner = () => {
    return (
        <div className="spinner-wrap">
            <div className="spinner" role="status" aria-live="polite">
                <span className="sr-only">Loading...</span>
            </div>
        </div>
    );
};

export default Spinner;
