import type { Trip } from '@/components/TripCard';

export const TRIPS: Trip[] = [
  {
    href: '/flamingo-fishing-charter',
    title: 'Flamingo Fishing Charter',
    area: 'Everglades National Park',
    blurb:
      'Run the backcountry out of Flamingo with a guide who fishes it year round. Tarpon migrations, redfish on the bank, snook in the creeks.',
    species: ['Tarpon', 'Snook', 'Redfish'],
    image: '/images/trips/flamingo.jpg',
  },
  {
    href: '/florida-keys-flats-fishing',
    title: 'Florida Keys Flats Fishing Charter',
    area: 'Upper & Middle Keys',
    blurb:
      'Sight-fishing on hard sand and turtle grass — tarpon migrations, snook along the mangrove edges, and redfish tailing on the flats.',
    species: ['Tarpon', 'Snook', 'Redfish'],
    image: '/images/snook-background.jpg',
    imagePosition: 'center 15%',
  },
  {
    href: '/backcountry-fishing-everglades',
    title: 'Backcountry Fishing Charter',
    area: 'Florida Bay',
    blurb:
      'Skinny water across Florida Bay basins, mangrove keys, and oyster bars. Perfect for anglers who want variety and a quieter, technical day.',
    species: ['Redfish', 'Snook', 'Trout'],
    image: '/images/redfish-background.jpg',
  },
  {
    href: '/lobster-bullynetting-charter',
    title: 'Lobster Bullynetting Charter',
    area: 'Key Biscayne',
    blurb:
      'A nighttime hunt for Florida spiny lobster in Biscayne Bay — spotted with lights and netted right from the boat, no swimming required.',
    species: ['Spiny Lobster'],
    image: '/images/CaptainWithLobster.jpeg',
  },
];
