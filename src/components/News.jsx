import React, { useEffect, useState } from 'react';
import NewsItem from './NewsItem';
import Spinner from './Spinner';
import PropTypes from 'prop-types';
import InfiniteScroll from 'react-infinite-scroll-component';

const News = (props) => {
    const [articles, setArticles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);
    const [totalResults, setTotalResults] = useState(0);
    const [error, setError] = useState(null);

    const capitalizeFirstLetter = (string) => {
        return string.charAt(0).toUpperCase() + string.slice(1);
    };

    const updateNews = async () => {
        props.setProgress(10);
        const isLocalhost = window.location.hostname === "localhost";

        const url = isLocalhost
            ? `https://gnews.io/api/v4/top-headlines?category=${props.category}&lang=en&max=${props.pageSize}&apikey=${props.apiKey}`
            : `/api/news?category=${props.category}&max=${props.pageSize}`;
        //    const url = `https://gnews.io/api/v4/top-headlines?category=${props.category}&lang=en&max=${props.pageSize}&apikey=${props.apiKey}`;
        setLoading(true);
        setError(null);
        setPage(1);

        try {
            let data = await fetch(url);
            props.setProgress(30);
            let parsedData = await data.json();

            if (parsedData.status === 'error') {
                throw new Error(parsedData.message || 'Could not load news.');
            }

            props.setProgress(70);
            setArticles(parsedData.articles || []);
            setTotalResults(parsedData.totalResults || 0);
        } catch (err) {
            setError(err.message || 'Something went wrong.');
            setArticles([]);
            setTotalResults(0);
        } finally {
            setLoading(false);
            props.setProgress(100);
        }
    };

    useEffect(() => {
        document.title = `${capitalizeFirstLetter(props.category)} - MonkeyNews`;
        updateNews();
    }, [props.category]);

    const fetchMoreData = async () => {
        if (articles.length >= totalResults) {
            return;
        }

        const nextPage = page + 1;
        const isLocalhost = window.location.hostname === "localhost";

        const url = isLocalhost
            ? `https://gnews.io/api/v4/top-headlines?category=${props.category}&lang=en&max=${props.pageSize}&apikey=${props.apiKey}`
            : `/api/news?category=${props.category}&max=${props.pageSize}`;

        let data = await fetch(url);
        let parsedData = await data.json();

        const newArticles = parsedData.articles || [];

        if (newArticles.length === 0) {
            setTotalResults(articles.length);
            return;
        }

        setArticles(articles.concat(newArticles));
        setTotalResults(parsedData.totalResults || 0);
        setPage(nextPage);
    };

    const showSkeleton = loading && articles.length === 0;
    const showEmpty = !loading && !error && articles.length === 0;

    return (
        <>
            <header className="section-header container">
                <p className="section-header__eyebrow">Live headlines · United States</p>
                <h1 className="section-header__title">
                    MonkeyNews - Top {capitalizeFirstLetter(props.category)} Headlines
                </h1>
            </header>

            <main className="news-page container">
                {showSkeleton && (
                    <div className="news-grid" aria-busy="true" aria-label="Loading articles">
                        {Array.from({ length: props.pageSize }).map((_, index) => (
                            <div className="skeleton-card" key={`skeleton-${index}`} aria-hidden="true">
                                <div className="skeleton skeleton--media" />
                                <div className="skeleton-card__body">
                                    <div className="skeleton skeleton--line" />
                                    <div className="skeleton skeleton--line skeleton--short" />
                                    <div className="skeleton skeleton--text" />
                                    <div className="skeleton skeleton--text" />
                                    <div className="skeleton skeleton--btn" />
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {error && (
                    <div className="state-message state-message--error" role="alert">
                        <h2 className="state-message__title">Couldn't load headlines</h2>
                        <p>{error}</p>
                        <button type="button" className="btn btn--primary" onClick={updateNews}>
                            Try again
                        </button>
                    </div>
                )}

                {showEmpty && (
                    <div className="state-message">
                        <h2 className="state-message__title">No headlines right now</h2>
                        <p>Check back in a little while for fresh {props.category} news.</p>
                    </div>
                )}

                {!showSkeleton && !error && articles.length > 0 && (
                    <InfiniteScroll
                        dataLength={articles.length}
                        next={fetchMoreData}
                        hasMore={articles.length < totalResults}
                        loader={<Spinner />}
                        endMessage={<p className="end-message">You're all caught up ✓</p>}
                    >
                        <div className="news-grid">
                            {articles.map((element, index) => {
                                return (
                                    <div
                                        className="news-grid__item"
                                        key={`${element.url}-${index}`}
                                    >
                                        <NewsItem
                                            title={element.title || ''}
                                            description={element.description || ''}
                                            imgUrl={element.image || element.urlToImage}
                                            newsUrl={element.url}
                                            author={element.author}
                                            date={element.publishedAt}
                                            source={element.source ? element.source.name : 'Unknown'}
                                        />
                                    </div>
                                );
                            })}
                        </div>
                    </InfiniteScroll>
                )}
            </main>
        </>
    );
};

News.defaultProps = {
    pageSize: 8,
    category: 'general',
};

News.propTypes = {
    pageSize: PropTypes.number,
    category: PropTypes.string,
    setProgress: PropTypes.func.isRequired,
};

export default News;
