import mongoose from 'mongoose';
import { config } from '../src/config';
import { UserModel, MovieModel, TVShowModel, MyListModel } from '../src/models';
import { Genre } from '../src/types';

const genres: Genre[] = ['Action', 'Comedy', 'Drama', 'Fantasy', 'Horror', 'Romance', 'SciFi'];

/**
 * Sample Users
 */
const users = [
    {
        id: 'user-1',
        username: 'john_doe',
        preferences: {
            favoriteGenres: ['Action', 'SciFi'] as Genre[],
            dislikedGenres: ['Horror'] as Genre[],
        },
        watchHistory: [
            { contentId: 'movie-1', watchedOn: new Date('2024-01-15'), rating: 5 },
            { contentId: 'tvshow-1', watchedOn: new Date('2024-02-20'), rating: 4 },
        ],
    },
    {
        id: 'user-2',
        username: 'jane_smith',
        preferences: {
            favoriteGenres: ['Romance', 'Comedy'] as Genre[],
            dislikedGenres: ['Horror', 'Action'] as Genre[],
        },
        watchHistory: [
            { contentId: 'movie-5', watchedOn: new Date('2024-03-10'), rating: 4 },
        ],
    },
    {
        id: 'user-3',
        username: 'bob_wilson',
        preferences: {
            favoriteGenres: ['Horror', 'Fantasy'] as Genre[],
            dislikedGenres: [] as Genre[],
        },
        watchHistory: [],
    },
    {
        id: 'user-4',
        username: 'alice_johnson',
        preferences: {
            favoriteGenres: ['Drama', 'Romance'] as Genre[],
            dislikedGenres: ['SciFi'] as Genre[],
        },
        watchHistory: [
            { contentId: 'movie-3', watchedOn: new Date('2024-01-05'), rating: 5 },
            { contentId: 'movie-7', watchedOn: new Date('2024-02-14') },
        ],
    },
    {
        id: 'user-5',
        username: 'charlie_brown',
        preferences: {
            favoriteGenres: ['Comedy', 'Action'] as Genre[],
            dislikedGenres: ['Drama'] as Genre[],
        },
        watchHistory: [],
    },
];

/**
 * Sample Movies
 */
const movies = [
    {
        id: 'movie-1',
        title: 'The Last Frontier',
        description: 'An epic space adventure set in the distant future.',
        genres: ['SciFi', 'Action'] as Genre[],
        releaseDate: new Date('2023-05-15'),
        director: 'Christopher Nolan',
        actors: ['Matthew McConaughey', 'Anne Hathaway', 'Jessica Chastain'],
    },
    {
        id: 'movie-2',
        title: 'Love in Paris',
        description: 'A romantic comedy about two strangers who meet in Paris.',
        genres: ['Romance', 'Comedy'] as Genre[],
        releaseDate: new Date('2023-02-14'),
        director: 'Nancy Meyers',
        actors: ['Emma Stone', 'Ryan Gosling'],
    },
    {
        id: 'movie-3',
        title: 'The Dark Kingdom',
        description: 'A fantasy epic about a prince who must reclaim his throne.',
        genres: ['Fantasy', 'Action'] as Genre[],
        releaseDate: new Date('2023-07-21'),
        director: 'Peter Jackson',
        actors: ['Kit Harington', 'Emilia Clarke', 'Lena Headey'],
    },
    {
        id: 'movie-4',
        title: 'Midnight Screams',
        description: 'A terrifying horror movie set in an abandoned asylum.',
        genres: ['Horror'] as Genre[],
        releaseDate: new Date('2023-10-31'),
        director: 'James Wan',
        actors: ['Patrick Wilson', 'Vera Farmiga'],
    },
    {
        id: 'movie-5',
        title: 'The Great Heist',
        description: 'A clever comedy about a group of misfits planning a bank robbery.',
        genres: ['Comedy', 'Action'] as Genre[],
        releaseDate: new Date('2023-03-10'),
        director: 'Steven Soderbergh',
        actors: ['George Clooney', 'Brad Pitt', 'Matt Damon'],
    },
    {
        id: 'movie-6',
        title: 'Tears of Joy',
        description: 'A touching drama about family reconciliation.',
        genres: ['Drama'] as Genre[],
        releaseDate: new Date('2023-11-22'),
        director: 'Greta Gerwig',
        actors: ['Saoirse Ronan', 'Laura Dern', 'Timothée Chalamet'],
    },
    {
        id: 'movie-7',
        title: 'Galaxy Warriors',
        description: 'An action-packed sci-fi adventure about intergalactic heroes.',
        genres: ['SciFi', 'Action'] as Genre[],
        releaseDate: new Date('2023-08-05'),
        director: 'James Gunn',
        actors: ['Chris Pratt', 'Zoe Saldana', 'Dave Bautista'],
    },
    {
        id: 'movie-8',
        title: 'The Last Dance',
        description: 'A romantic drama about two dancers competing for a championship.',
        genres: ['Romance', 'Drama'] as Genre[],
        releaseDate: new Date('2023-04-20'),
        director: 'Damien Chazelle',
        actors: ['Emma Watson', 'Miles Teller'],
    },
    {
        id: 'movie-9',
        title: 'Dragon\'s Breath',
        description: 'A fantasy adventure featuring dragons and ancient magic.',
        genres: ['Fantasy', 'Action'] as Genre[],
        releaseDate: new Date('2023-06-15'),
        director: 'Denis Villeneuve',
        actors: ['Timothée Chalamet', 'Zendaya', 'Oscar Isaac'],
    },
    {
        id: 'movie-10',
        title: 'Laugh Out Loud',
        description: 'A hilarious comedy about a struggling comedian\'s journey.',
        genres: ['Comedy'] as Genre[],
        releaseDate: new Date('2023-01-20'),
        director: 'Judd Apatow',
        actors: ['Pete Davidson', 'Bill Hader', 'Kristen Wiig'],
    },
    {
        id: 'movie-11',
        title: 'The Silent Witness',
        description: 'A gripping drama about a courtroom mystery.',
        genres: ['Drama'] as Genre[],
        releaseDate: new Date('2023-09-08'),
        director: 'Aaron Sorkin',
        actors: ['Denzel Washington', 'Viola Davis', 'Mahershala Ali'],
    },
    {
        id: 'movie-12',
        title: 'Haunted Manor',
        description: 'A spine-chilling horror about a family moving into a haunted house.',
        genres: ['Horror'] as Genre[],
        releaseDate: new Date('2023-10-13'),
        director: 'Mike Flanagan',
        actors: ['Carla Gugino', 'Henry Thomas', 'Kate Siegel'],
    },
    {
        id: 'movie-13',
        title: 'Star Crossed',
        description: 'A sci-fi romance about lovers from different planets.',
        genres: ['SciFi', 'Romance'] as Genre[],
        releaseDate: new Date('2023-12-01'),
        director: 'Lana Wachowski',
        actors: ['Keanu Reeves', 'Carrie-Anne Moss'],
    },
    {
        id: 'movie-14',
        title: 'The Comedy Club',
        description: 'A mockumentary about life in a New York comedy club.',
        genres: ['Comedy'] as Genre[],
        releaseDate: new Date('2023-05-01'),
        director: 'Taika Waititi',
        actors: ['Jemaine Clement', 'Rhys Darby', 'Aubrey Plaza'],
    },
    {
        id: 'movie-15',
        title: 'Eternal Night',
        description: 'A dark fantasy about vampires in modern-day society.',
        genres: ['Fantasy', 'Horror'] as Genre[],
        releaseDate: new Date('2023-10-20'),
        director: 'Guillermo del Toro',
        actors: ['Oscar Isaac', 'Florence Pugh', 'Willem Dafoe'],
    },
    {
        id: 'movie-16',
        title: 'The Chase',
        description: 'An action thriller about a detective hunting a serial killer.',
        genres: ['Action', 'Drama'] as Genre[],
        releaseDate: new Date('2023-08-18'),
        director: 'David Fincher',
        actors: ['Jake Gyllenhaal', 'Rebecca Ferguson'],
    },
    {
        id: 'movie-17',
        title: 'Summer Love',
        description: 'A sweet romantic comedy set during summer vacation.',
        genres: ['Romance', 'Comedy'] as Genre[],
        releaseDate: new Date('2023-07-04'),
        director: 'Richard Curtis',
        actors: ['Florence Pugh', 'Andrew Garfield'],
    },
    {
        id: 'movie-18',
        title: 'The Awakening',
        description: 'A sci-fi thriller about humanity discovering alien life.',
        genres: ['SciFi'] as Genre[],
        releaseDate: new Date('2023-11-10'),
        director: 'Denis Villeneuve',
        actors: ['Amy Adams', 'Jeremy Renner', 'Forest Whitaker'],
    },
    {
        id: 'movie-19',
        title: 'Family Ties',
        description: 'A heartwarming drama about three generations of a family.',
        genres: ['Drama'] as Genre[],
        releaseDate: new Date('2023-12-25'),
        director: 'Bong Joon-ho',
        actors: ['Song Kang-ho', 'Cho Yeo-jeong', 'Park So-dam'],
    },
    {
        id: 'movie-20',
        title: 'Nightmare Street',
        description: 'A horror movie about a neighborhood with a dark secret.',
        genres: ['Horror'] as Genre[],
        releaseDate: new Date('2023-10-27'),
        director: 'Jordan Peele',
        actors: ['Daniel Kaluuya', 'Lupita Nyong\'o', 'Winston Duke'],
    },
];

/**
 * Sample TV Shows
 */
const tvShows = [
    {
        id: 'tvshow-1',
        title: 'Galaxy Explorers',
        description: 'A sci-fi series about a crew exploring the galaxy.',
        genres: ['SciFi', 'Action'] as Genre[],
        episodes: [
            { episodeNumber: 1, seasonNumber: 1, releaseDate: new Date('2023-01-10'), director: 'Jon Favreau', actors: ['Pedro Pascal', 'Gina Carano'] },
            { episodeNumber: 2, seasonNumber: 1, releaseDate: new Date('2023-01-17'), director: 'Bryce Dallas Howard', actors: ['Pedro Pascal', 'Carl Weathers'] },
            { episodeNumber: 3, seasonNumber: 1, releaseDate: new Date('2023-01-24'), director: 'Jon Favreau', actors: ['Pedro Pascal', 'Werner Herzog'] },
        ],
    },
    {
        id: 'tvshow-2',
        title: 'Love Island: Extended',
        description: 'A romantic reality show about singles looking for love.',
        genres: ['Romance', 'Drama'] as Genre[],
        episodes: [
            { episodeNumber: 1, seasonNumber: 1, releaseDate: new Date('2023-06-01'), director: 'Reality TV', actors: ['Various Contestants'] },
            { episodeNumber: 2, seasonNumber: 1, releaseDate: new Date('2023-06-02'), director: 'Reality TV', actors: ['Various Contestants'] },
        ],
    },
    {
        id: 'tvshow-3',
        title: 'The Comedy Hour',
        description: 'A sketch comedy series featuring various comedians.',
        genres: ['Comedy'] as Genre[],
        episodes: [
            { episodeNumber: 1, seasonNumber: 1, releaseDate: new Date('2023-09-15'), director: 'Lorne Michaels', actors: ['Various Comedians'] },
            { episodeNumber: 2, seasonNumber: 1, releaseDate: new Date('2023-09-22'), director: 'Lorne Michaels', actors: ['Various Comedians'] },
            { episodeNumber: 3, seasonNumber: 1, releaseDate: new Date('2023-09-29'), director: 'Lorne Michaels', actors: ['Various Comedians'] },
            { episodeNumber: 4, seasonNumber: 1, releaseDate: new Date('2023-10-06'), director: 'Lorne Michaels', actors: ['Various Comedians'] },
        ],
    },
    {
        id: 'tvshow-4',
        title: 'Haunted Histories',
        description: 'A horror anthology series about historical hauntings.',
        genres: ['Horror', 'Drama'] as Genre[],
        episodes: [
            { episodeNumber: 1, seasonNumber: 1, releaseDate: new Date('2023-10-01'), director: 'Mike Flanagan', actors: ['Victoria Pedretti', 'Oliver Jackson-Cohen'] },
            { episodeNumber: 2, seasonNumber: 1, releaseDate: new Date('2023-10-08'), director: 'Mike Flanagan', actors: ['Carla Gugino', 'Henry Thomas'] },
        ],
    },
    {
        id: 'tvshow-5',
        title: 'Kingdom of Thorns',
        description: 'A fantasy epic about warring kingdoms.',
        genres: ['Fantasy', 'Drama'] as Genre[],
        episodes: [
            { episodeNumber: 1, seasonNumber: 1, releaseDate: new Date('2023-04-01'), director: 'Ryan Condal', actors: ['Matt Smith', 'Emma D\'Arcy', 'Paddy Considine'] },
            { episodeNumber: 2, seasonNumber: 1, releaseDate: new Date('2023-04-08'), director: 'Clare Kilner', actors: ['Matt Smith', 'Emma D\'Arcy'] },
            { episodeNumber: 3, seasonNumber: 1, releaseDate: new Date('2023-04-15'), director: 'Greg Yaitanes', actors: ['Matt Smith', 'Olivia Cooke'] },
        ],
    },
    {
        id: 'tvshow-6',
        title: 'Action Squad',
        description: 'An action series about an elite special forces team.',
        genres: ['Action'] as Genre[],
        episodes: [
            { episodeNumber: 1, seasonNumber: 1, releaseDate: new Date('2023-03-01'), director: 'Antoine Fuqua', actors: ['Idris Elba', 'Charlie Hunnam'] },
            { episodeNumber: 2, seasonNumber: 1, releaseDate: new Date('2023-03-08'), director: 'Antoine Fuqua', actors: ['Idris Elba', 'Charlie Hunnam'] },
        ],
    },
    {
        id: 'tvshow-7',
        title: 'Office Laughs',
        description: 'A mockumentary sitcom about life in a paper company.',
        genres: ['Comedy'] as Genre[],
        episodes: [
            { episodeNumber: 1, seasonNumber: 1, releaseDate: new Date('2023-02-01'), director: 'Greg Daniels', actors: ['Steve Carell', 'Rainn Wilson', 'John Krasinski'] },
            { episodeNumber: 2, seasonNumber: 1, releaseDate: new Date('2023-02-08'), director: 'Greg Daniels', actors: ['Steve Carell', 'Jenna Fischer'] },
            { episodeNumber: 3, seasonNumber: 1, releaseDate: new Date('2023-02-15'), director: 'Greg Daniels', actors: ['Steve Carell', 'B.J. Novak'] },
        ],
    },
    {
        id: 'tvshow-8',
        title: 'The Romantic',
        description: 'A drama series about complex romantic relationships.',
        genres: ['Romance', 'Drama'] as Genre[],
        episodes: [
            { episodeNumber: 1, seasonNumber: 1, releaseDate: new Date('2023-05-15'), director: 'Shonda Rhimes', actors: ['Regé-Jean Page', 'Phoebe Dynevor'] },
            { episodeNumber: 2, seasonNumber: 1, releaseDate: new Date('2023-05-22'), director: 'Shonda Rhimes', actors: ['Regé-Jean Page', 'Nicola Coughlan'] },
        ],
    },
    {
        id: 'tvshow-9',
        title: 'Space Station Alpha',
        description: 'A sci-fi drama about life on a space station.',
        genres: ['SciFi', 'Drama'] as Genre[],
        episodes: [
            { episodeNumber: 1, seasonNumber: 1, releaseDate: new Date('2023-07-01'), director: 'Ron Moore', actors: ['Katee Sackhoff', 'Edward James Olmos'] },
            { episodeNumber: 2, seasonNumber: 1, releaseDate: new Date('2023-07-08'), director: 'Ron Moore', actors: ['Katee Sackhoff', 'Tricia Helfer'] },
        ],
    },
    {
        id: 'tvshow-10',
        title: 'Creature Features',
        description: 'An anthology horror series featuring different monsters.',
        genres: ['Horror', 'Fantasy'] as Genre[],
        episodes: [
            { episodeNumber: 1, seasonNumber: 1, releaseDate: new Date('2023-10-20'), director: 'Guillermo del Toro', actors: ['Various Cast'] },
            { episodeNumber: 2, seasonNumber: 1, releaseDate: new Date('2023-10-27'), director: 'Guillermo del Toro', actors: ['Various Cast'] },
        ],
    },
];

/**
 * Sample My List items
 */
const myListItems = [
    { userId: 'user-1', contentId: 'movie-1', contentType: 'movie', addedAt: new Date('2024-01-20') },
    { userId: 'user-1', contentId: 'movie-3', contentType: 'movie', addedAt: new Date('2024-01-22') },
    { userId: 'user-1', contentId: 'tvshow-1', contentType: 'tvshow', addedAt: new Date('2024-01-25') },
    { userId: 'user-1', contentId: 'movie-7', contentType: 'movie', addedAt: new Date('2024-02-01') },
    { userId: 'user-2', contentId: 'movie-2', contentType: 'movie', addedAt: new Date('2024-02-10') },
    { userId: 'user-2', contentId: 'movie-5', contentType: 'movie', addedAt: new Date('2024-02-15') },
    { userId: 'user-2', contentId: 'tvshow-3', contentType: 'tvshow', addedAt: new Date('2024-02-20') },
    { userId: 'user-3', contentId: 'movie-4', contentType: 'movie', addedAt: new Date('2024-03-01') },
    { userId: 'user-3', contentId: 'movie-12', contentType: 'movie', addedAt: new Date('2024-03-05') },
    { userId: 'user-3', contentId: 'tvshow-4', contentType: 'tvshow', addedAt: new Date('2024-03-10') },
    { userId: 'user-3', contentId: 'tvshow-10', contentType: 'tvshow', addedAt: new Date('2024-03-15') },
];

async function seed(): Promise<void> {
    try {
        console.log('🌱 Starting database seed...');
        console.log(`📦 Connecting to MongoDB: ${config.mongodb.uri}`);

        await mongoose.connect(config.mongodb.uri);
        console.log('✅ Connected to MongoDB');

        // Clear existing data
        console.log('🗑️  Clearing existing data...');
        await Promise.all([
            UserModel.deleteMany({}),
            MovieModel.deleteMany({}),
            TVShowModel.deleteMany({}),
            MyListModel.deleteMany({}),
        ]);

        // Insert users
        console.log('👤 Inserting users...');
        await UserModel.insertMany(users);
        console.log(`   ✓ Created ${users.length} users`);

        // Insert movies
        console.log('🎬 Inserting movies...');
        await MovieModel.insertMany(movies);
        console.log(`   ✓ Created ${movies.length} movies`);

        // Insert TV shows
        console.log('📺 Inserting TV shows...');
        await TVShowModel.insertMany(tvShows);
        console.log(`   ✓ Created ${tvShows.length} TV shows`);

        // Insert My List items
        console.log('📝 Inserting My List items...');
        await MyListModel.insertMany(myListItems);
        console.log(`   ✓ Created ${myListItems.length} list items`);

        console.log('\n✅ Database seed completed successfully!');
        console.log('\n📊 Summary:');
        console.log(`   • Users: ${users.length}`);
        console.log(`   • Movies: ${movies.length}`);
        console.log(`   • TV Shows: ${tvShows.length}`);
        console.log(`   • My List Items: ${myListItems.length}`);

        console.log('\n🔑 Test user IDs:');
        users.forEach(user => {
            console.log(`   • ${user.id} (${user.username})`);
        });

    } catch (error) {
        console.error('❌ Seed failed:', error);
        process.exit(1);
    } finally {
        await mongoose.disconnect();
        console.log('\n📤 Disconnected from MongoDB');
    }
}

seed();
