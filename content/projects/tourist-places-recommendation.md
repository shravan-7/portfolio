---
title: Tourist Places Recommendation System
summary: A travel recommendation platform that suggests tourist places to each person by combining collaborative and content-based filtering.
year: 2024
role: Developer
# Lower numbers come first. The first three appear on the home page.
order: 5
stack: [Django, Python, scikit-learn, pandas, MySQL, JavaScript, Bootstrap]
# What you built in each layer. Leave a layer empty if it was not your part.
built:
  interface: Django templates with JavaScript and Bootstrap for browsing places, saving favourites and viewing recommendations.
  api: A Django application with a hybrid recommender written with scikit-learn and pandas.
  data: MySQL for application data, with place and rating datasets feeding the recommender.
  infra: Deployed on Render.
# The main screenshot. This one is a placeholder: put the real file in
# public/projects/, point src at it and describe it in alt.
image:
  src: /projects/tourist-places-recommendation.svg
  alt: Placeholder for a screenshot of the Tourist Places Recommendation System.
liveUrl: https://tpr-flub.onrender.com
repoUrl: https://github.com/shravan-7/TPR
---

## What it does

The platform recommends tourist places that fit each person, whether they want a beach, a city or a historical site. People can save their favourite places and read the details of each recommended location.

## How the recommender works

It is a hybrid of two approaches, and the final score for a place blends both.

- **Content-based filtering:** each place is described by its category and city. Those descriptions are turned into TF-IDF vectors, and a person's stated preferences are compared against them with cosine similarity.
- **Collaborative filtering:** ratings are arranged in a sparse matrix of people and places. For a given person, the system finds the most similar people and averages their ratings.

The collaborative part looks like this:

```python
def get_cf_scores(user_item_matrix, user_id_map, user_id, n_similar=10):
    if user_id not in user_id_map:
        return np.zeros(user_item_matrix.shape[1])

    user_index = user_id_map[user_id]
    user_vector = user_item_matrix[user_index].toarray().flatten()
    similarities = cosine_similarity(user_vector.reshape(1, -1), user_item_matrix.toarray())[0]
    similar_users = np.argsort(similarities)[::-1][1:n_similar+1]
    return user_item_matrix[similar_users].mean(axis=0).A1
```

A person with no ratings yet gets zero from this function, so their first recommendations come from the content-based side alone.

I improved the accuracy of the recommendations by refining the models over several iterations. The data loading and the TF-IDF matrix are cached with joblib so that repeated requests do not recompute them.
