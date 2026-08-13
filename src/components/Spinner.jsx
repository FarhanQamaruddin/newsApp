import React from 'react';

const Spinner = () => {
    return (
        <div className="d-flex justify-content-center my-3">
            <div 
                className="spinner-border text-dark" 
                role="status"
                style={{ width: '25px', height: '25px', borderWidth: '3px' }} // Yahan se size exact control hoga
            >
                <span className="visually-hidden">Loading...</span>
            </div>
        </div>
    );
};

export default Spinner;