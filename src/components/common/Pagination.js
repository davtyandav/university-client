import React from 'react';
import {useTranslation} from "../../i18n/LanguageContext";
import "../../styles/common/Pagination.css";

const Pagination = ({currentPage, totalPages, onPageChange}) => {
    const {t} = useTranslation();

    if (totalPages <= 1) return null;

    return (
        <div className="pagination">
            <button
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="pagination-button"
            >
                {t('pagination.prev')}
            </button>

            <div className="pagination-pages">
                {Array.from({length: totalPages}, (_, index) => {
                    const pageNumber = index + 1;
                    return (
                        <button
                            key={pageNumber}
                            onClick={() => onPageChange(pageNumber)}
                            className={`pagination-page ${currentPage === pageNumber ? 'pagination-page--active' : ''}`}
                        >
                            {pageNumber}
                        </button>
                    );
                })}
            </div>

            <button
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="pagination-button"
            >
                {t('pagination.next')}
            </button>
        </div>
    );
};

export default Pagination;
