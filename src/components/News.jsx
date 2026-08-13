import React, { useEffect, useState } from 'react';
import NewsItem from './NewsItem';
import Spinner from './spinner';
import PropTypes from 'prop-types';
import InfiniteScroll from "react-infinite-scroll-component";

const News = (props) => {
    const [articles, setArticles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);
    const [totalResults, setTotalResults] = useState(0);

    const capitalizeFirstLetter = (string) => {
        return string.charAt(0).toUpperCase() + string.slice(1);
    }

    const updateNews = async () => {
        props.setProgress(10);
        const url = `https://newsapi.org/v2/top-headlines?category=${props.category}&apiKey=${props.apiKey}&page=1&pageSize=${props.pageSize}`;
        setLoading(true);
        setPage(1);

        let data = await fetch(url);
        props.setProgress(30);
        let parsedData = await data.json();

        props.setProgress(70);
        setArticles(parsedData.articles || []);
        setTotalResults(parsedData.totalResults || 0);
        setLoading(false);
        props.setProgress(100);
    }

    useEffect(() => {
        document.title = `${capitalizeFirstLetter(props.category)} - MonkeyNews`;
        updateNews();
    }, [props.category]);

    const fetchMoreData = async () => {
        if (articles.length >= totalResults) {
            return;
        }

        const nextPage = page + 1;
        const url = `https://newsapi.org/v2/top-headlines?category=${props.category}&apiKey=${props.apiKey}&page=${nextPage}&pageSize=${props.pageSize}`;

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

    return (
        <>
            <h2 className="text-center" style={{ margin: '45px 0px', marginTop: '90px' }}>
                MonkeyNews - Top {capitalizeFirstLetter(props.category)} Headlines
            </h2>
            {loading && <Spinner />}
            <InfiniteScroll
                dataLength={articles.length}
                next={fetchMoreData}
                hasMore={articles.length < totalResults}
                loader={<Spinner />}
            >
                <div className="container my-3">
                    <div className="row g-4 justify-content-center">
                        {articles && articles.map((element, index) => {
                            return (
                                <div
                                    className="col-lg-4 col-md-3 d-flex align-items-stretch"
                                    key={`${element.url}-${index}`}
                                >
                                    <NewsItem
                                        title={element.title ? element.title.slice(0, 45) : ""}
                                        description={element.description ? element.description.slice(0, 88) : ""}
                                        imgUrl={element.urlToImage}
                                        newsUrl={element.url}
                                        author={element.author}
                                        date={element.publishedAt}
                                        source={element.source ? element.source.name : "Unknown"}
                                    />
                                </div>
                            )
                        })}
                    </div>
                </div>
            </InfiniteScroll>
        </>
    )
}

News.defaultProps = {
    pageSize: 8,
    category: 'general'
}

News.propTypes = {
    pageSize: PropTypes.number,
    category: PropTypes.string,
    setProgress: PropTypes.func.isRequired
}

export default News;