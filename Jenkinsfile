@Library('ci-library@main') _

pipeline {

    agent any

    environment {
        APP_NAME = 'node-app'
        IMAGE = 'yourusername/node-app'
        TAG = "${BUILD_NUMBER}"
    }

    stages {

        stage('Build Application') {
            steps {
                script {
                    buildApp(
                        appName: APP_NAME,
                        buildCommand: 'npm install'
                    )
                }
            }
        }

        stage('Run Tests') {
            steps {
                script {
                    runTests(
                        appName: APP_NAME,
                        testCommand: 'npm test'
                    )
                }
            }
        }

        stage('Build Docker Image') {
            steps {
                script {
                    buildImage(
                        image: IMAGE,
                        tag: TAG
                    )
                }
            }
        }

        stage('Push Docker Image') {
            steps {
                script {
                    pushImage(
                        image: IMAGE,
                        tag: TAG,
                        registry: 'https://index.docker.io/v1/',
                        credentialsId: 'dockerhub-creds'
                    )
                }
            }
        }

        stage('Deploy') {
            steps {
                script {
                    deployApp(
                        appName: APP_NAME,
                        image: IMAGE,
                        tag: TAG,
                        hostPort: '8080',
                        containerPort: '3000'
                    )
                }
            }
        }
    }
}
