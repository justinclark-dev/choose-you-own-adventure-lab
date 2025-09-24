const prompt = require('prompt-sync')()
const username = prompt('What is your name? ')
let story = `\nThis is a story about ${username}.\n`

function adventureChoice() {
    console.log('Choose from one of the following adventures:')
    const adventures = ['walk the dog', 'give the cat a bath', 'go for a hike']
    for (let i=0; i<adventures.length; i++) {
        let itemNumber = i+1
        console.log(`${itemNumber}. ${adventures[i]}`)
    }
    const adventureNum = prompt('Enter the number of your choice: ')
    return adventures[adventureNum-1]
}

function walkDog() {
    const miles = prompt('How many miles do you want to walk? ')
    story += `${username} walked the dog for ${miles} miles.`
}
function catBath() {
    const why = prompt('Why in the world would you bath a cat? ')
    story += `${username} wanted to bathe the cat because ${why}, \n`+
        `but that was a dumb mistake, becuase now ${username} is in the ER \n`+
        `getting the cat's claws surgically removed from ${username}'s face.`
}
function goHike() {
    const place = prompt('Where would you like to hike? ')
    story += `${username} wants to hike ${place}, it's very nice.`
}

const adventure = adventureChoice()
story += `One day, ${username} decided to ${adventure}.\n`
switch (adventure) {
    case 'walk the dog':
        walkDog()
        break
    case 'give the cat a bath':
        catBath()
        break
    case 'go for a hike':
        goHike()
        break
}

console.log(story)