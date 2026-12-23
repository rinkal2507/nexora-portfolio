
import React from 'react';
import { Helmet } from 'react-helmet-async';

function SEO({ title, description, keywords }) {
    return (
        <Helmet>
            <title>{title}</title>

            <meta
                name="description"
                content={description}
            />

            <meta
                name="keywords"
                content={keywords}
            />

            <meta name="robots" content="index, follow" />

            <meta
                name="viewport"
                content="width=device-width, initial-scale=1.0"
            />
        </Helmet>
    );
}

export default SEO;
