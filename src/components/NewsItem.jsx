import React from 'react';

const NewsItem = (props) => {
    let { title, description, imgUrl, newsUrl, author, date, source } = props;
    const defaultImg = 'https://images.unsplash.com/photo-1585829365295-ab7cd400c167?w=500&auto=format&fit=crop';

    const handleImageError = (e) => {
        e.target.onerror = null;
        e.target.src = defaultImg;
    };

    const formattedDate = date
        ? new Date(date).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'short',
              day: 'numeric',
          })
        : '';

    const authorName = author || 'Unknown';
    const initial = (authorName.charAt(0) || '?').toUpperCase();

    return (
        <article className="news-card">
            <div className="news-card__media">
                <img
                    src={imgUrl || defaultImg}
                    className="news-card__image"
                    alt={title || 'News article image'}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={handleImageError}
                />
                <span className="news-card__badge">{source}</span>
            </div>

            <div className="news-card__body">
                <h3 className="news-card__title" title={title}>{title}</h3>
                <p className="news-card__summary">{description}</p>

                <div className="news-card__meta">
                    <span className="news-card__author">
                        <span className="news-card__avatar" aria-hidden="true">{initial}</span>
                        <span className="news-card__author-name">{authorName}</span>
                    </span>
                    {formattedDate && (
                        <time className="news-card__date" dateTime={date}>
                            {formattedDate}
                        </time>
                    )}
                </div>

                <div className="news-card__footer">
                    <a
                        href={newsUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="news-card__cta"
                    >
                        Read article
                        <span className="news-card__arrow" aria-hidden="true">→</span>
                        <span className="sr-only">: {title}</span>
                    </a>
                </div>
            </div>
        </article>
    );
};

export default NewsItem;
