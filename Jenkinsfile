pipeline {
  agent any

  environment {
    NODE_ENV = 'test'
    JWT_SECRET = 'jenkins-secret'
  }

  stages {
    stage('Checkout code') {
      steps {
        checkout scm
      }
    }

    stage('Install Dependencies') {
      steps {
        sh 'npm ci'
      }
    }

    stage('Unit Test') {
      steps {
        sh 'npm run test:unit'
      }
    }

    stage('Integration Test') {
      steps {
        sh 'npm run test:integration'
      }
    }

    stage('API Test') {
      steps {
        sh 'npm run test:api'
      }
    }

    stage('Deploy Staging') {
      steps {
        sh 'npm run deploy:staging'
      }
    }

    stage('Selenium Test') {
      steps {
        sh 'npm run test:selenium'
      }
    }

    stage('Deploy Production') {
      steps {
        sh 'npm run deploy:production'
      }
    }
  }

  post {
    always {
      archiveArtifacts artifacts: 'tests/**/*.js, Jenkinsfile, dockerfile', fingerprint: true
    }
  }
}
