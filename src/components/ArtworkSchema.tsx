import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Artwork } from './ArtworkGrid';

interface ArtworkSchemaProps {
  artworks: Artwork[];
  listName: string;
  url: string;
}

const SITE = 'https://kunstportfolio-van-jan.lovable.app';

const ArtworkSchema: React.FC<ArtworkSchemaProps> = ({ artworks, listName, url }) => {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: listName,
    url,
    numberOfItems: artworks.length,
    itemListElement: artworks.map((artwork, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'VisualArtwork',
        name: artwork.title,
        description: artwork.description,
        image: artwork.image.startsWith('http') ? artwork.image : `${SITE}${artwork.image}`,
        artform: artwork.category,
        ...(artwork.material ? { artMedium: artwork.material, material: artwork.material } : {}),
        ...(artwork.year ? { dateCreated: artwork.year } : {}),
        ...(artwork.dimensions ? { size: artwork.dimensions } : {}),
        creator: {
          '@type': 'Person',
          name: 'Jan Voorendt',
          url: `${SITE}/over-jan`,
        },
        url,
      },
    })),
  };

  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
    </Helmet>
  );
};

export default ArtworkSchema;
