import React from 'react';

const NewsItem = (props) => {
    let { title, description, imgUrl, newsUrl, author, date, source } = props;
    const defaultImg = "https://images.unsplash.com/photo-1585829365295-ab7cd400c167?w=500&auto=format&fit=crop";

    const handleImageError = (e) => {
        e.target.onerror = null;
        e.target.src = defaultImg;
    };

    return (
        <div className='my-3 h-100 w-100'>
            <div className="card h-100 shadow-sm" style={{ maxWidth: "30rem" }}>
                <div style={{
                    display: 'flex',
                    justifyContent: 'flex-end',
                    zIndex: '1',
                    position: 'absolute',
                    right: '0'
                }}>
                    <span className="badge rounded-pill bg-danger">
                        {source}
                    </span>
                </div>

                <img
                    src={imgUrl || defaultImg}
                    className="card-img-top"
                    alt="News"
                    style={{ height: '200px', objectFit: 'cover' }}
                    referrerPolicy="no-referrer"
                    onError={handleImageError}
                />

                <div className="card-body d-flex flex-column">
                    <h5 className="card-title">{title}...</h5>
                    <p className="card-text">{description}...</p>
                    <p className='card-text'>
                        <small className="text-muted">
                            By {!author ? "Unknown" : author} on {new Date(date).toGMTString()}
                        </small>
                    </p>

                    <a href={newsUrl} target='_blank' rel="noreferrer" className="btn btn-sm btn-dark mt-auto">
                        Read More
                    </a>
                </div>
            </div>
        </div>
    );
};

export default NewsItem;