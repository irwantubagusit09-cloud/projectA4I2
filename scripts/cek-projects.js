require('dotenv').config();
const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));


const owner = process.env.GITHUB_OWNER || 'Apinkgo';

const query = `{
  user(login: "${owner}") {
    projectsV2(first: 10) {
      nodes {
        id
        title
        url
        closed
        number
        createdAt
        updatedAt
        items(first: 5) {
          nodes {
            id
            content {
              __typename
              ... on Issue {
                title
                url
                state
              }
              ... on PullRequest {
                title
                url
                state
              }
              ... on DraftIssue {
                title
              }
            }
            fieldValues(first: 10) {
              nodes {
                ... on ProjectV2ItemFieldSingleSelectValue {
                  field {
                    ... on ProjectV2SingleSelectField {
                      name
                    }
                  }
                  name
                }
              }
            }
          }
        }
      }
    }
  }
}`;

fetch('https://api.github.com/graphql', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `bearer ${process.env.GITHUB_TOKEN}`
  },
  body: JSON.stringify({ query })
})
  .then(res => res.json())
  .then(data => {
    if (data.errors) {
      console.error('GraphQL errors:', data.errors);
      return;
    }
    const projects = data.data.user.projectsV2.nodes;
    if (!projects.length) {
      console.log(`Tidak ada project board v2 ditemukan untuk user ${owner}.`);
      return;
    }
    projects.forEach(project => {
      console.log(`\nProject: ${project.title}`);
      console.log(`URL: ${project.url}`);
      console.log(`ID: ${project.id}`);
      console.log(`Number: ${project.number}`);
      console.log(`Closed: ${project.closed}`);
      console.log(`Created: ${project.createdAt}`);
      console.log(`Updated: ${project.updatedAt}`);
      if (project.items.nodes.length) {
        console.log('Items:');
        project.items.nodes.forEach(item => {
          if (item.content) {
            const c = item.content;
            const status = item.fieldValues.nodes.find(value => value.field?.name === 'Status')?.name;
            const label = status || c.state || c.__typename || 'UNKNOWN';
            const url = c.url ? `: ${c.url}` : '';
            console.log(`- [${label}] ${c.title || '(Tanpa judul)'}${url}`);
          } else {
            console.log('- (No content)');
          }
        });
      } else {
        console.log('No items in this project.');
      }
    });
  })
  .catch(err => console.error('Error:', err));
