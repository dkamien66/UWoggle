## UWoggle

[Presentation + Demo Video](https://docs.google.com/presentation/d/1z6keStBv3SweIEPh1vzV_1w6kM4dRhJp/edit?usp=sharing&ouid=102374492817877928145&rtpof=true&sd=true)

### Project Abstract

<!--A one paragraph summary of what the software will do.-->

A basic application of the game Boggle. Users will be able to participate in real-time games with other users. There will be an algorithm to randomly shuffle the letter dice and lay them out; an interface for entering your words; a scoring feature displaying everyone's wordlists and highlighting unique entries; etc.

Additional features may include customizable game settings, user accounts, tracking user stats, playing against a computer, and the ability to design custom boards for others to play, choosing different alphabets, incorporating a shared "definitive" dictionary, etc.

### Customer

<!--A brief description of the customer for this software, both in general (the population who might eventually use such a system) and specifically for this document (the customer(s) who informed this document). Every project will have a customer from the CS506 instructional staff. Requirements should not be derived simply from discussion among team members. Ideally your customer should not only talk to you about requirements but also be excited later in the semester to use the system.-->

The customer is anyone who wants to have fun with this word finding game.
Our main customer is someone from the CS506 instructional staff.

### Specification

<!--A detailed specification of the system. UML, or other diagrams, such as finite automata, or other appropriate specification formalisms, are encouraged over natural language.-->

<!--Include sections, for example, illustrating the database architecture (with, for example, an ERD).-->

<!--Included below are some sample diagrams, including some example tech stack diagrams.-->

#### Technology Stack

![local machine tech stack](./localTechStack.jpeg)
![remote virtual machine tech stack](./remoteVMTechStack.png)

#### Database

```mermaid
erDiagram

    USERS {
        INT user_id PK
        VARCHAR username UK
        VARCHAR email UK
        VARCHAR password_hash
        INT high_score
        INT number_of_games_played
        BOOLEAN is_verified
        BOOLEAN is_online
        DATETIME created_at
        DATETIME updated_at
    }

    FRIEND_GAME_INVITES {
        INT id PK
        INT host_user_id FK
        INT invitee_user_id FK
        BIGINT game_id UK
        VARCHAR join_code
        ENUM status
        DATETIME created_at
    }

    EMAIL_VERIFICATIONS {
        INT id PK
        INT user_id FK
        VARCHAR token UK
        DATETIME expires_at
    }

    FRIENDS {
        INT id PK
        INT requester_id FK
        INT addressee_id FK
        ENUM status
        DATETIME created_at
        DATETIME responded_at
    }

    GAMES {
        INT id PK
        VARCHAR mode
        VARCHAR status
        INT timer_seconds
        VARCHAR join_code UK
        VARCHAR host_name
        VARCHAR guest_name
        VARCHAR board_layout
        INT max_score
        INT host_score
        INT guest_score
        TEXT host_found_words
        TEXT guest_found_words
        BOOLEAN host_submitted
        BOOLEAN guest_submitted
        VARCHAR winner_slot
        BOOLEAN completed
        DATETIME created_at
        DATETIME started_at
        DATETIME completed_at
    }

    FEEDBACK {
        INT id PK
        INT user_id FK
        VARCHAR category
        TEXT message
        VARCHAR contact
        DATETIME created_at
    }

    USERS ||--o{ EMAIL_VERIFICATIONS : verifies

    USERS ||--o{ FRIEND_GAME_INVITES : hosts
    USERS ||--o{ FRIEND_GAME_INVITES : invited

    USERS ||--o{ FRIENDS : requester
    USERS ||--o{ FRIENDS : addressee

    USERS ||--o{ FEEDBACK : submits

    GAMES ||--|| FRIEND_GAME_INVITES : invite_for
```

### Standards & Conventions

<!--This is a link to a seperate coding conventions document / style guide-->

[Style Guide & Conventions](STYLE.md)
