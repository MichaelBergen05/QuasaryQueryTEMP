using System.Collections;
using System.Collections.Generic;
using UnityEngine;
using TMPro;
using UnityEngine.UI;
using UnityEngine.SceneManagement;

public class GameManager : MonoBehaviour
{
    public GameObject briefing;
    public GameObject howTo;
    public TextMeshPro briefingText;
    public AudioClip message;
    public AudioClip restart;
    public AudioClip briefingMusic;
    public AudioClip mainMusic;
    

    // Start is called before the first frame update
    void Start()
    {
        AudioSource.PlayClipAtPoint(restart, Camera.main.transform.position);
        //AudioSource.PlayClipAtPoint(mainMusic, Camera.main.transform.position);

    }

    // Update is called once per frame
    void Update()
    {
        
    }

    public void Restart()
    {
        SceneManager.LoadScene("_Level_2");
    }

    public void Briefing()
    {
        AudioSource.PlayClipAtPoint(message, Camera.main.transform.position);
        briefing.SetActive(false);
        howTo.SetActive(true);
    }
    public void HowTo()
    {
        howTo.SetActive(false);
        //AudioSource.PlayClipAtPoint(mainMusic, Camera.main.transform.position);
    }
}
