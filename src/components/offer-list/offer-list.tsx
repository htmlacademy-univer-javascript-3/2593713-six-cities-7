import { memo } from 'react';
import PlaceCard from '../place-card/place-card';
import { Offer } from '../../types/offer';

type OfferListProps = {
  offers: Offer[];
  onActiveOfferChange?: (id: string) => void;
};

function OfferList({ offers, onActiveOfferChange }: OfferListProps): JSX.Element {
  return (
    <div className="cities__places-list places__list tabs__content">
      {offers.map((offer) => (
        <PlaceCard
          key={offer.id}
          offer={offer}
          onMouseEnter={onActiveOfferChange ? () => onActiveOfferChange(offer.id) : undefined}
        />
      ))}
    </div>
  );
}

const MemoizedOfferList = memo(OfferList);
export default MemoizedOfferList;
