# SDI Blended Project 1 Scaffold

# Project Title
Metropolitan Museum of Art (MET) Repository

# Project Purpose
The overall purpose of this project is to create an interactive page that utilizes the MET API database. In particular, this projects seeks to operate as an art repository where the user can filter the pieces made available based on specifically selected criteria.

# Project Functionalities
- Site automatically pulls artwork from the API to create a default home page
- User can insert specific search criteria via a search bar that is activated either using the enter key or search button
- User can narrow search using optional fields: Title, Artist, Department
- User can perform an unlimited amount of searches using the site
- User will recieve an alert if the search criteria is invalid and will prompt the user on how to correct their input
- User can view the name and title of each piece by hovering over the image
- User can click on a specific piece of interest to gain more information
- User can navigate back to the search page with a functional home button
- User can view the MET locations using the Locations button in the footer
- User can submit a message to the MET using the Contact Us button in the footer
- User can view the MET's Privacy Policy using the Privacy Policy button in the footer
- User can view the MET's Terms of Use/Terms and Conditions using the Terms and Conditions button in the footer

# Project Goals
  Basic Requirements
  - Identify the functionality and features for what is attempted to be        achieved, what should be rendered to your page, what will the user see when they navigate to your page (Completed)
  - Should present data from API in a human-readable format utilizing fetch and promises (Completed)
  - Should present data from API in an aesthetically pleasing format using semantic HTML and CSS (Completed)
  - Should have event handlers for user interaction (Completed)
  - Should contain a README with instructions to new users on how to set up and run the application (Completed)

  Bonus Content
  - Should utilize classes that use private properties when applicable (N/A)
  - Utilize Postman to test APIs (Completed)
  - Expand the functionality of the page to provide additional details (Completed)
  - Should have more than three features (Completed)
  - Implement a loading spinner for slow API Calls (Completed)

# Project Content
Primary Files
- index.html: Home Page display, including every time the page updates following a search (linked to main.css and index.js)
- main.css: Decorative organization of the Home Page
- index.js: Code for all interactivity on the page to include functionalities on the header and footer of all the pages

Additional Files
- location.html & location.css: Provide information on the two MET locations
- privacy.html & privacy.css: Contain the MET's Privacy Policy information
- terms.html & terms.css: Contain the MET's API Terms of Use information
- image.html & image.css: Contain more information on a user selected piece (Incomplete)

# Download Project
- Fork and clone project: https://github.com/sambotros01/sdi-blended-project1-scaffold
- Access Metropoliton Museum of Art Collection API: https://github.com/metmuseum/openaccess
- For more information on the organization of the MET API: https://metmuseum.github.io/#departments
- Postman can be utilized to view the API data more closely, if desired

# Run Project
Since the MET API does not require any access keys, running the project is very straight forward. Once all the files in the Project Content are locally downloaded, simply running the code on your computer should suffice to run the project. Open the index.html on your local browser to view the main page. Additional pages following that will automatically load on your browser when clicked.